import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#100D1C",
  },

  banner: {
    width: width,
    height: 180,
  },

  bannerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    paddingTop: 48,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  botaoHeader: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(15, 16, 21, 0.5)",
    alignItems: "center",
    justifyContent: "center",
  },

  conteudoContainer: {
    paddingHorizontal: 24,
    marginTop: -50,
    alignItems: "center",
  },
  avatarContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#8a4fff",
    overflow: "hidden",
    backgroundColor: "#0f1015",
    marginBottom: 16,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  username: {
    fontSize: 24,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  arroba: {
    fontSize: 14,
    color: "#8a4fff",
    fontWeight: "600",
  },
});
