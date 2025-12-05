import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import CustomButton from "../../components/CustomButton";
import NotesList from "../../components/NotesList";
import ModalNotes from "../../components/ModalNotes";

// Тип однієї нотатки
type Note = {
    id: number;
    text: string;
    completed: boolean;
};

export default function NotesScreen() {
    // Типізуємо масив нотаток
    const [notes, setNotes] = useState<Note[]>([]);
    const [modalVisible, setModalVisible] = useState<boolean>(false);
    const [textNote, setTextNote] = useState<string>("");

    // Додати нову нотатку
    const addNote = () => {
        if (textNote.trim() === "") return;

        const newNote: Note = {
            id: Date.now(),
            text: textNote,
            completed: false,
        };

        setNotes((prevNotes) => [...prevNotes, newNote]);
        setTextNote("");
        setModalVisible(false);
    };

    // Видалити нотатку
    const deleteNote = (id: number) => {
        setNotes((prevNotes) => prevNotes.filter((item) => item.id !== id));
    };

    // Позначити як виконано / не виконано
    const toggleNote = (id: number) => {
        setNotes((prevNotes) =>
            prevNotes.map((item) =>
                item.id === id
                    ? { ...item, completed: !item.completed }
                    : item
            )
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Мої нотатки</Text>

            <CustomButton
                title="Додати нотатку"
                onPress={() => setModalVisible(true)}
            />

            <NotesList
                notes={notes}
                deleteNote={deleteNote}
                toggleNote={toggleNote}
            />

            <ModalNotes
                modalVisible={modalVisible}
                setModalVisible={setModalVisible}
                textNote={textNote}
                setTextNote={setTextNote}
                addNote={addNote}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#121212",
        padding: 20,
    },
    title: {
        color: "white",
        fontSize: 26,
        fontWeight: "700",
        marginBottom: 10,
    },
});
