package security;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.security.enterprise.credential.Credential;
import jakarta.security.enterprise.credential.UsernamePasswordCredential;
import jakarta.security.enterprise.identitystore.CredentialValidationResult;
import jakarta.security.enterprise.identitystore.IdentityStore;

import java.util.Set;

@ApplicationScoped

public class DemoIdentityStore implements IdentityStore {

    @Override
    public CredentialValidationResult validate(Credential credential) {

        System.out.println("=== IDENTITY STORE CALLED ===");

        if (!(credential instanceof UsernamePasswordCredential)) {
            System.out.println("Wrong credential type");
            return CredentialValidationResult.INVALID_RESULT;
        }

        UsernamePasswordCredential userCredential =
                (UsernamePasswordCredential) credential;

        String username = userCredential.getCaller();

        System.out.println("Username: " + username);

        String expectedPassword =
                System.getenv("TRANSLATOR_PASSWORD");

        System.out.println("Password variable exists: "
                + (expectedPassword != null && !expectedPassword.isBlank()));

        if (expectedPassword == null || expectedPassword.isBlank()) {
            System.out.println("Password environment variable is missing");
            return CredentialValidationResult.INVALID_RESULT;
        }

        boolean valid = userCredential.compareTo(
                "translator",
                expectedPassword
        );

        System.out.println("Credentials valid: " + valid);

        if (valid) {
            System.out.println("Authentication successful");

            return new CredentialValidationResult(
                    username,
                    Set.of("USER")
            );
        }

        System.out.println("Authentication failed");

        return CredentialValidationResult.INVALID_RESULT;
    }
}
