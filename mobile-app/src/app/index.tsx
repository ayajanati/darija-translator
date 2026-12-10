import React, { useState } from "react";

import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    ScrollView,
    ActivityIndicator
} from "react-native";

const API_URL = "http://localhost:8080/darija-translator/rest/api/translate";



const USERNAME = "USERNAME";
const PASSWORD = "PASSWORD";

export default function App() {

    const [text, setText] = useState("");
    const [translation, setTranslation] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const translate = async () => {

        if (!text.trim()) {
            setError("Please enter some text.");
            return;
        }

        setLoading(true);
        setError("");
        setTranslation("");

        try {

            const credentials = btoa(
                `${USERNAME}:${PASSWORD}`
            );

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Basic ${credentials}`
                },

                body: JSON.stringify({
                    text: text
                })

            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error("Translation failed.");
            }

            setTranslation(data.translatedText);

        } catch (e) {

            setError(e.message);

        } finally {

            setLoading(false);

        }

    };

    return (

        <ScrollView contentContainerStyle={styles.container}>

            <Text style={styles.title}>
                Darija Translator
            </Text>

            <Text style={styles.subtitle}>
                English to Moroccan Darija
            </Text>

            <TextInput
                style={styles.input}
                multiline
                placeholder="Enter your English text..."
                value={text}
                onChangeText={setText}
            />

            <Button
                title="Translate"
                onPress={translate}
                disabled={loading}
            />

            {loading && <ActivityIndicator size="large" />}

            {!!translation && (
                <View style={styles.result}>
                    <Text style={styles.resultTitle}>
                        Translation
                    </Text>

                    <Text style={styles.arabic}>
                        {translation}
                    </Text>
                </View>
            )}

            {!!error && (
                <Text style={styles.error}>
                    {error}
                </Text>
            )}

        </ScrollView>

    );

}

const styles = StyleSheet.create({

    container: {
        flexGrow: 1,
        padding: 25,
        paddingTop: 70,
        backgroundColor: "#f5f7fb"
    },

    title: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#2563eb"
    },

    subtitle: {
        marginTop: 10,
        marginBottom: 25,
        color: "#64748b"
    },

    input: {
        backgroundColor: "white",
        borderWidth: 1,
        borderColor: "#cbd5e1",
        borderRadius: 10,
        padding: 15,
        height: 150,
        textAlignVertical: "top",
        marginBottom: 20
    },

    result: {
        backgroundColor: "white",
        padding: 20,
        marginTop: 25,
        borderRadius: 10
    },

    resultTitle: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 15
    },

    arabic: {
        fontSize: 20,
        textAlign: "right",
        lineHeight: 35
    },

    error: {
        color: "red",
        marginTop: 15
    }

});