package resource;

import java.util.Map;
import dto.TranslationRequest;
import dto.TranslationResponse;
import jakarta.annotation.security.RolesAllowed;
import jakarta.enterprise.context.RequestScoped;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import service.TranslationService;

@RequestScoped
@Path("/api")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class TranslatorResource {
    @Inject
    private TranslationService translationService;

    @POST
    @Path("/translate")
    @RolesAllowed("USER")
    public Response translate(TranslationRequest request){
        if(request == null || request.getText() == null || request.getText().isBlank()){
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\\\"error\\\":\\\"Text is required\\\"}")
                    .build();
        }

        try{

            String originalText = request.getText();

            String translatedText = translationService.translate(originalText);
            TranslationResponse result = new TranslationResponse(originalText,translatedText);
            return Response.ok(result).build();
        }catch (IllegalArgumentException e){
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity("{\"error\":\"Invalid input\"}")
                    .build();

        } catch (Exception e) {

            return Response.status(
                            Response.Status.BAD_GATEWAY
                    )
                    .entity(Map.of("error", "Text is required"))
                    .build();
        }
        }

}
