export async function POST(request: Request) {
    try{
        const body = await request.json();
        

        if (typeof body.from !== "string" || typeof body.message !== "string") {
            return Response.json(
                { error: "Les champs doivent être du texte." },
                { status: 400 }
            );
            }

        const from = body.from.trim();
        const message = body.message.trim();

        if(!from || !from.includes("@") || !message){
            return Response.json({
                error: "Veuillez  renseigner un email valide et un message"
            },
            {status: 400}
        );

        }


        const apiKey = process.env.RESEND_API_KEY;

        if(!apiKey){
            return Response.json(
                {error: "Configuration email manquante coté serveur. "},
                {status: 500}
            )
        }

        const resendRes = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                from: "Portfolio <onboarding@resend.dev>",
                to: ["ak.heloise2007@gmail.com"],
                reply_to: from,
                subject: `Nouveau message portfolio de ${from}`,
                text: `Expéditeur : ${from}\n\nMessage :\n${message}`,
            }),
            });

        if (!resendRes.ok) {
        return Response.json(
            { error: "L'envoi de l'email a échoué." },
            { status: 502 }
        );
        }

    return Response.json({ ok: true });
    }catch{
        return Response.json(
            {
                error: "Requete invalide"

            },
            {status: 400}
        )
    }
    
}