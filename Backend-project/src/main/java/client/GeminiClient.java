package client;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import jakarta.enterprise.context.ApplicationScoped;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

@ApplicationScoped
public class GeminiClient {

    private static final String API_URL = "https://generativelanguage.googleapis.com/v1beta/models/"
            + "gemini-2.5-flash:generateContent";

    private final HttpClient httpClient = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(20)).build();
    private final ObjectMapper mapper = new ObjectMapper();


    public String generateTranslation(String text) throws Exception {
        String apiKey = System.getenv("GEMINI_API_KEY");
        if (apiKey == null || apiKey.isBlank()) {
            throw new IllegalStateException("GEMINI_API_KEY environment variable is missing");
        }

        String prompt = """
                You are a professional Moroccan Darija translator.
                
                Translate the following text into natural,
                authentic Moroccan Arabic (Darija).
                
                Rules:
                - Use Moroccan Darija, not Modern Standard Arabic.
                - Write using Arabic script.
                - Preserve the original meaning.
                - Keep the tone and intention of the original.
                - Do not explain the translation.
                - Return only the translated text.
                
                Text to translate:
                """ + text;

        ObjectNode body = mapper.createObjectNode();

        ArrayNode contents = body.putArray("contents");

        ObjectNode content = contents.addObject();

        ArrayNode parts = content.putArray("parts");
        parts.addObject().put("text", prompt);

        HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create(API_URL))
                .timeout(Duration.ofSeconds(60))
                .header("Content-Type", "application/json")
                .header("x-goog-api-key", apiKey)
                .POST(
                        HttpRequest.BodyPublishers.ofString(
                                mapper.writeValueAsString(body)
                        )
                ).build();

        HttpResponse<String> response = httpClient.send(
                request,
                HttpResponse.BodyHandlers.ofString()
        );

        if (response.statusCode() != 200) {
            throw new RuntimeException("Gemini API error: HTTP "
                    + response.statusCode());
        }

        JsonNode json = mapper.readTree(response.body());

        JsonNode candidates = json.path("candidates");

        if(!candidates.isArray() || candidates.isEmpty()){
            throw new RuntimeException(
                    "Gemini returned no translation"
            );
        }

        String result = candidates.get(0)
                .path("content")
                .path("parts")
                .get(0)
                .path("text")
                .asText("");

        if(result.isBlank() ){
            throw new RuntimeException(" Gemini returned an empty translation");
        }

        return result.trim();

    }
}

