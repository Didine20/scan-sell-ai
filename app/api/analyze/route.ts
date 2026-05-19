export async function POST(req: Request) {
  const body = await req.json();

  const objet = body.objet;
  const description = body.description;

  return Response.json({
    categorie: "mobilier",
    etat: "moyen",
    decision: "recyclage"
  });
}
