import { StyleSheet } from 'react-native';

export const homeStyles = StyleSheet.create({
        scrollContainer: {
        flexGrow: 1,
        paddingBottom: 100, // Dá espaço suficiente em baixo para a barra flutuante não tapar o conteúdo
        },
        container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        },
        texto: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '700',
        },
});
