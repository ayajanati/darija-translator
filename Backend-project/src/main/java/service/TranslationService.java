package service;

import client.GeminiClient;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;

@ApplicationScoped
public class TranslationService {
    @Inject
    private GeminiClient geminiClient;

    public String translate(String text) throws Exception{
        if(text == null || text.isBlank()){
            throw new IllegalArgumentException(
                    "Text cannot be empty"
            );
        }
        if(text.length() > 5000){
            throw new IllegalArgumentException(
                    "Text cannot exceed 5000 characters"
            );
        }

        return geminiClient.generateTranslation(text);
    }
}
