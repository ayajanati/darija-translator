<?php

$translation = "";
$error = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $text = trim($_POST["text"] ?? "");

    if ($text === "") {

        $error = "Please enter some text.";

    } else {

        $apiUrl =
            "http://localhost:8080/darija-translator/rest/api/translate";

        $username = getenv("TRANSLATOR_USERNAME");
        $password = getenv("TRANSLATOR_PASSWORD");

        $data = json_encode([
            "text" => $text
        ]);

        $ch = curl_init($apiUrl);

        curl_setopt_array($ch, [

            CURLOPT_RETURNTRANSFER => true,

            CURLOPT_POST => true,

            CURLOPT_POSTFIELDS => $data,

            CURLOPT_HTTPHEADER => [
                "Content-Type: application/json",
                "Accept: application/json"
            ],

            CURLOPT_USERPWD => $username . ":" . $password,

            CURLOPT_TIMEOUT => 90

        ]);

        $response = curl_exec($ch);

        $httpCode = curl_getinfo(
            $ch,
            CURLINFO_HTTP_CODE
        );

        if ($response === false) {

            $error = "Unable to contact the API.";

        } else {

            $result = json_decode($response, true);

            if ($httpCode === 200) {

                $translation =
                    $result["translatedText"] ?? "";

            } else {

                $error =
                    $result["error"] ?? "Translation failed.";

            }

        }

        curl_close($ch);

    }

}

?>

<!DOCTYPE html>
<html lang="en">

<head>

    <meta charset="UTF-8">

    <title>Darija Translator</title>

    <style>

        body {
            font-family: Arial;
            max-width: 650px;
            margin: 60px auto;
            padding: 20px;
            background: #f5f7fb;
        }

        textarea {
            width: 100%;
            height: 130px;
            padding: 12px;
            box-sizing: border-box;
        }

        button {
            margin-top: 15px;
            padding: 12px 25px;
            background: #2563eb;
            color: white;
            border: none;
            cursor: pointer;
        }

        .result {
            background: white;
            padding: 20px;
            margin-top: 25px;
            direction: rtl;
            text-align: right;
        }

        .error {
            color: red;
        }

    </style>

</head>

<body>

    <h1>Darija Translator</h1>

    <p>Translate English into Moroccan Darija.</p>

    <form method="POST">

        <textarea
            name="text"
            placeholder="Enter your English text..."
            required
        ><?= htmlspecialchars($_POST["text"] ?? "") ?></textarea>

        <br>

        <button type="submit">Translate</button>

    </form>

    <?php if ($translation): ?>

        <div class="result">

            <h3>Translation</h3>

            <?= htmlspecialchars($translation) ?>

        </div>

    <?php endif; ?>

    <p class="error">
        <?= htmlspecialchars($error) ?>
    </p>

</body>

</html>