import { StyleSheet, Platform, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const settingsStyles = StyleSheet.create({
    // 🟢 NOVO: Garante que a imagem de fundo rasga 100% do telemóvel
    backgroundGlobal: {
        width: width,
        height: height,
        backgroundColor: '#070610', // Cor de segurança caso a foto demore a carregar
    },
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'ios' ? 60 : 40,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 24,
        gap: 12,
    },
    botaoVoltar: {
        width: 32,
        height: 32,
        alignItems: 'center',
        justifyContent: 'center',
    },
    tituloHeader: {
        fontSize: 24,
        fontWeight: '900',
        color: '#ffffff',
        letterSpacing: -0.5,
    },
    scrollContainer: {
        paddingHorizontal: 20,
        paddingBottom: 60,
        gap: 20,
    },
    // 🟢 ATUALIZADO: Fundo agora é translúcido para deixar ver o teu background por trás
    cartaoPerfil: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(19, 17, 36, 0.75)', // Opacidade premium
        borderWidth: 1,
        borderColor: 'rgba(157, 78, 221, 0.25)',
        borderRadius: 20,
        padding: 16,
        justifyContent: 'space-between',
    },
    perfilEsquerda: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    avatarContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        borderWidth: 2,
        borderColor: '#9d4edd',
        backgroundColor: '#0c0b16',
    },
    avatar: {
        width: '100%',
        height: '100%',
        borderRadius: 32,
    },
    blocoNomes: {
        gap: 4,
    },
    nomeUsuario: {
        fontSize: 18,
        fontWeight: '800',
        color: '#ffffff',
    },
    subtextoPerfil: {
        fontSize: 13,
        color: '#a1a1aa', // Mais claro para dar contraste sobre a foto
        fontWeight: '500',
    },
    // 🟢 ATUALIZADO: Fundo agora é translúcido
    blocoOpcoes: {
        backgroundColor: 'rgba(19, 17, 36, 0.75)', // Opacidade premium
        borderWidth: 1,
        borderColor: 'rgba(157, 78, 221, 0.2)',
        borderRadius: 20,
        overflow: 'hidden',
    },
    linhaOpcao: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 18,
    },
    opcaoEsquerda: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    blocoTextoOpcao: {
        gap: 2,
    },
    textoPrincipal: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ffffff',
    },
    textoSecundario: {
        fontSize: 12,
        color: '#8e8e93', // Mais claro para legibilidade sobre a foto
        fontWeight: '500',
    },
    linhaDivisoria: {
        height: 1,
        backgroundColor: 'rgba(157, 78, 221, 0.12)',
        marginHorizontal: 20,
    },
    botaoSair: {
        width: '100%',
        height: 56,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 69, 58, 0.08)',
        borderWidth: 1,
        borderColor: 'rgba(255, 69, 58, 0.25)',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
    },
    textoSair: {
        fontSize: 16,
        fontWeight: '700',
        color: '#ff453a',
    }
});
