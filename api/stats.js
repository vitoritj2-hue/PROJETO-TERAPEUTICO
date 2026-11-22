import { neon } from '@neondatabase/serverless';

// Números agregados para o mapa da landing page.
// Só devolve CONTAGENS (por estado, por mês, totais): nunca nomes, CPF, telefones ou qualquer dado de paciente.
const UFS = `(values ('AC','acre'),('AL','alagoas'),('AP','amapa'),('AM','amazonas'),('BA','bahia'),('CE','ceara'),('DF','distrito federal'),('ES','espirito santo'),('GO','goias'),('MA','maranhao'),('MT','mato grosso'),('MS','mato grosso do sul'),('MG','minas gerais'),('PA','para'),('PB','paraiba'),('PR','parana'),('PE','pernambuco'),('PI','piaui'),('RJ','rio de janeiro'),('RN','rio grande do norte'),('RS','rio grande do sul'),('RO','rondonia'),('RR','roraima'),('SC','santa catarina'),('SP','sao paulo'),('SE','sergipe'),('TO','tocantins'))`;

const QUERY = `
with u(uf,nome) as ${UFS},
reg as (
  select estado, cidade, created_at, sessoes::text as ses from fichas_triagem
  union all
  select estado, cidade, created_at, sessoes::text from fichas_casal
),
calc as (
  select r.*,
    coalesce(
      (select u.uf from u where trim(coalesce(r.estado,'')) ~ '^[A-Za-z]{2}$' and u.uf = upper(trim(r.estado))),
      (select u.uf from u where u.nome = regexp_replace(translate(lower(trim(coalesce(r.estado,''))),'áàâãäéèêëíìîïóòôõöúùûüç','aaaaaeeeeiiiiooooouuuuc'),'\\s+',' ','g')),
      (select u.uf from u where trim(coalesce(r.cidade,'')) ~* '^(.*?)\\s*([-—–/,]|\\s)\\s*[a-z]{2}\\s*$'
                         and u.uf = upper(substring(trim(coalesce(r.cidade,'')) from '([A-Za-z]{2})\\s*$')))
    ) as uf,
    regexp_replace(translate(lower(trim(regexp_replace(coalesce(r.cidade,''),'\\s*([-—–/,]|\\s)\\s*[a-z]{2}\\s*$','','i'))),'áàâãäéèêëíìîïóòôõöúùûüç','aaaaaeeeeiiiiooooouuuuc'),'\\s+',' ','g') as cid
  from reg r
)
select
  (select json_object_agg(uf, n) from (select uf, count(*) n from calc where uf is not null group by uf) x) as por_uf,
  (select count(*) from (select distinct uf, cid from calc where uf is not null and cid <> '') y) as cidades,
  (select json_object_agg(m, n) from (select to_char(created_at,'YYYY-MM') m, count(*) n from calc group by 1 order by 1) z) as meses,
  (select coalesce(sum(nullif(regexp_replace(ses,'\\D','','g'),'')::int),0) from calc) as sessoes,
  (select count(*) from terapeutas where coalesce(bloqueado,false) = false and nivel is not null and nivel::text <> '0') as terapeutas
`;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Método não permitido' });
  try {
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql(QUERY);
    const r = rows[0] || {};
    return res.status(200).json({
      por_uf: r.por_uf || {},
      cidades: Number(r.cidades) || 0,
      meses: r.meses || {},
      sessoes: Number(r.sessoes) || 0,
      terapeutas: Number(r.terapeutas) || 0,
      atualizado: new Date().toISOString(),
    });
  } catch (e) {
    console.error('stats', e && e.message);
    return res.status(500).json({ error: 'Números indisponíveis no momento' });
  }
}
