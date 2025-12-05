import React from "react";
import { Modal, View, TextInput, Text, StyleSheet } from "react-native";
import CustomButton from "./CustomButton";

type ModalNotesProps = {
    modalVisible: boolean;
    setModalVisible: (value: boolean) => void;
    textNote: string;
    setTextNote: (value: string) => void;
    addNote: () => void;
};

export default function ModalNotes({
    modalVisible,
    setModalVisible,
    textNote,
    setTextNote,
    addNote,
}: ModalNotesProps) {
    return (
        <Modal animationType="slide" transparent={true} visible={modalVisible}>
            <View style={styles.container}>
                <View style={styles.modalBox}>
                    <Text style={styles.title}>Додати нотатку</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Введіть нотатку..."
                        placeholderTextColor="#aaa"
                        value={textNote}
                        onChangeText={setTextNote}
                    />

                    <CustomButton title="Додати" onPress={addNote} />
                    <CustomButton
                        title="Закрити"
                        variant="secondary"
                        onPress={() => setModalVisible(false)}
                    />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    modalBox: {
        width: "80%",
        backgroundColor: "#1E1E1E",
        padding: 20,
        borderRadius: 15,
    },
    title: {
        color: "white",
        fontSize: 20,
        fontWeight: "700",
        marginBottom: 15,
    },
    input: {
        backgroundColor: "#2C2C2C",
        color: "white",
        padding: 12,
        borderRadius: 10,
        marginBottom: 15,
    },
});
