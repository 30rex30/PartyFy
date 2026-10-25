import { StyleSheet } from 'react-native';

export const loginStyles = StyleSheet.create({
    background: {
        flex: 1,
        width: '100%',
        height: '100%'
    },
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 32,
        paddingVertical: 40 
    },
    logoTexto: {
        fontSize: 48,
        fontWeight: '900',
        color: '#ffffff',
        textAlign: 'center',
        marginBottom: 48,
        letterSpacing: -1
    },
    logoRoxo: {
        color: '#8a4fff'
    },
    tituloSeccao: {
        fontSize: 18,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 20
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#0f1015',
        borderWidth: 1,
        borderColor: '#1c1d24',
        borderRadius: 16,
        height: 56,
        paddingHorizontal: 16,
        marginBottom: 16,
        position: 'relative'
    },
    iconeInput: {
        marginRight: 12
    },
    input: {
        flex: 1,
        color: '#ffffff',
        fontSize: 15,
        height: '100%'
    },
    iconeOlho: {
        position: 'absolute',
        right: 16,
        padding: 4
    },
    botaoEntrar: {
        backgroundColor: '#8a4fff',
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
        shadowColor: '#8a4fff',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 5
    },
    textoBotaoEntrar: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '700'
    },
    linhaDivisoriaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 24,
        gap: 12
    },
    linhaFina: {
        flex: 0.3,
        height: 1,
        backgroundColor: '#1c1d24'
    },
    textoOu: {
        color: '#555559',
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase'
    },
    botaoSocial: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12,
        backgroundColor: '#0f1015',
        borderWidth: 1,
        borderColor: '#1c1d24',
        height: 54,
        borderRadius: 27,
        marginBottom: 12
    },
    textoSocial: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600'
    },
    containerAlternativo: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 24
    },
    textoNormal: {
        color: '#8e8e93',
        fontSize: 13,
        fontWeight: '500'
    },
    textoLink: {
        color: '#8a4fff', 
        fontSize: 13,
        fontWeight: '900'
    },
    textForgot: {
        color: '#8a4fff', 
        fontSize: 13,
        fontWeight: '900'
    }
});
