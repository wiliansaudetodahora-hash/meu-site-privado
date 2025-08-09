// Este arquivo deve ser salvo como: /netlify/functions/downloadHandler.js

// A função 'handler' é o ponto de entrada que o Netlify vai executar.
exports.handler = async function(event, context) {
    // 'event' contém todas as informações da requisição que o nosso site fez,
    // incluindo o corpo (body), cabeçalhos (headers), etc.

    // 1. Verificamos se a requisição é do tipo POST.
    if (event.httpMethod !== 'POST') {
        return {
            statusCode: 405, // Method Not Allowed
            body: JSON.stringify({ message: "Método não permitido. Use POST." }),
        };
    }

    try {
        // 2. O corpo (body) da requisição vem como uma string.
        // Nós o convertemos de volta para um objeto JavaScript.
        const data = JSON.parse(event.body);
        const url = data.videoUrl;

        // 3. Verificamos se a URL foi realmente enviada.
        if (!url) {
            return {
                statusCode: 400, // Bad Request
                body: JSON.stringify({ message: "Nenhuma URL fornecida." }),
            };
        }

        // --- LÓGICA DE DOWNLOAD (FUTURO) ---
        // Aqui é onde, no futuro, faremos todo o trabalho pesado:
        // - Usar uma biblioteca como 'axios' para buscar o HTML da URL.
        // - Usar 'cheerio' para analisar o HTML e encontrar o link .m3u8.
        // - Usar 'ffmpeg' para juntar os pedaços de vídeo.
        // Por enquanto, vamos apenas retornar uma mensagem de sucesso.

        console.log(`URL recebida para análise: ${url}`);

        // 4. Se tudo deu certo, retornamos uma resposta de sucesso (statusCode 200).
        // O corpo da resposta é um objeto JSON que nosso site vai receber e exibir.
        return {
            statusCode: 200,
            body: JSON.stringify({
                message: `URL recebida com sucesso! Próximo passo seria processar: ${url}`,
            }),
        };

    } catch (error) {
        // 5. Se ocorrer qualquer erro (ex: JSON mal formatado),
        // retornamos um erro genérico do servidor.
        console.error("Erro na função:", error);
        return {
            statusCode: 500, // Internal Server Error
            body: JSON.stringify({ message: "Ocorreu um erro interno no servidor." }),
        };
    }
};
