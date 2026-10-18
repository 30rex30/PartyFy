import { LinearGradient } from "expo-linear-gradient";
import {
    Dimensions,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const { height } = Dimensions.get("window");

interface Slide2Props {
  onContinuar: () => void;
  onLogin: () => void;
}

export function Slide2Eventos({ onContinuar, onLogin }: Slide2Props) {
  return (
    <View style={style.container}>
      {/* 📸 FOTO DO CONCERTO (Metade Superior do Ecrã) */}
      <View style={style.containerImagem}>
        <Image
          source={require("../../../assets/img/FotoSlide.jpg")} 
          style={style.imagemConcerto}
          resizeMode="cover"
        />

        {/* 🔮 EFEITO ESFUMADO NATIVO */}
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.5)", "#000000"]}
          style={style.gradienteEsfumado}
        />
      </View>

  
      <View style={style.blocoConteudo}>
        <Text style={style.titulo}>
          Cria eventos{"\n"}
          <Text style={style.tituloRoxo}>e convida os teus{"\n"}amigos.</Text>
        </Text>

        <Text style={style.descricao}>
          Organiza saídas, festas, concertos e muito mais. Tudo num só lugar.
        </Text>

       
        <View style={style.dotsRow}>
          <View style={style.dot} />
          <View style={[style.dot, style.dotAtivo]} />
          <View style={style.dot} />
        </View>
      </View>

    
      <View style={style.blocoInferior}>
        <TouchableOpacity style={style.botaoContinuar} onPress={onContinuar}>
          <Text style={style.textoBotao}>Continuar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={style.linkLogin} onPress={onLogin}>
          <Text style={style.textoLink}>
            Já tens conta?{" "}
            <Text style={style.linkDestacado}>Iniciar sessão</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000000",
  },
  containerImagem: {
    height: height * 0.45,
    width: "100%",
    position: "relative",
  },
  imagemConcerto: {
    width: "100%",
    height: "100%",
  },
  gradienteEsfumado: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 120,
  },
  blocoConteudo: {
    paddingHorizontal: 32,
    marginTop: 20,
  },
  titulo: {
    fontSize: 34,
    fontWeight: "900",
    color: "#fff",
    lineHeight: 42,
    marginBottom: 16,
    letterSpacing: -0.5,
  },
  tituloRoxo: {
    color: "#9d4edd",
  },
  descricao: {
    fontSize: 17,
    color: "#8e8e93",
    lineHeight: 24,
    fontWeight: "400",
  },
  dotsRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 32,
    alignItems: "center",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#3a3a3c",
  },
  dotAtivo: {
    backgroundColor: "#9d4edd",
    width: 18,
  },
  blocoInferior: {
    position: "absolute",
    bottom: 50,
    left: 32,
    right: 32,
    alignItems: "center",
  },
  botaoContinuar: {
    backgroundColor: "#7b2cbf",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 20,
  },
  textoBotao: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  linkLogin: {
    paddingVertical: 8,
  },
  textoLink: {
    color: "#8e8e93",
    fontSize: 14,
  },
  linkDestacado: {
    color: "#9d4edd",
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});
