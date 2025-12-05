import React from "react";
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
} from "react-native";

// Тип однієї нотатки
type Note = {
    id: number;
    text: string;
    completed: boolean;
};

// Типи пропсів
type NotesListProps = {
    notes: Note[];
    deleteNote: (id: number) => void;
    toggleNote: (id: number) => void;
};

export default function NotesList({
    notes,
    deleteNote,
    toggleNote,
}: NotesListProps) {
    return (
        <FlatList
            data={notes}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <View style={styles.noteItem}>
                    <TouchableOpacity
                        onPress={() => toggleNote(item.id)}
                        style={{ flex: 1 }}
                    >
                        <Text
                            style={[
                                styles.text,
                                item.completed && styles.completed,
                            ]}
                        >
                            {item.text}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => deleteNote(item.id)}>
                        <Text style={styles.delete}>✖</Text>
                    </TouchableOpacity>
                </View>
            )}
        />
    );
}

const styles = StyleSheet.create({
    noteItem: {
        backgroundColor: "#1E1E1E",
        padding: 15,
        borderRadius: 10,
        marginVertical: 6,
        flexDirection: "row",
        alignItems: "center",
    },
    text: {
        color: "white",
        fontSize: 16,
    },
    completed: {
        textDecorationLine: "line-through",
        opacity: 0.5,
    },
    delete: {
        color: "red",
        fontSize: 20,
        marginLeft: 12,
    },
});
