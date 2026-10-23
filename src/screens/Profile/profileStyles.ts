import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get("window");

export const profileStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#070610", 
  },

  banner: {
    width: width,
    height: 220, 
  },

  bannerOverlay: {
    flex: 1,
    backgroundColor: "rgba(7, 6, 16, 0.4)",
    paddingTop: 54,
    paddingHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  botaoHeader: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(20, 18, 38, 0.7)", 
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    alignItems: "center",
    justifyContent: "center",
  },

  conteudoContainer: {
    paddingHorizontal: 24,
    marginTop: -60, 
    alignItems: "center", 
  },
  
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 4,
    borderColor: "#564bb9", 
    overflow: "hidden",
    backgroundColor: "#131124",
    marginBottom: 16,
    shadowColor: "#9d4edd",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  username: {
    fontSize: 28,
    fontWeight: "900",
    color: "#ffffff",
    letterSpacing: -0.5,
    marginBottom: 4,
  },
  arroba: {
    fontSize: 14,
    color: "#9d4edd", 
    fontWeight: "600",
    marginBottom: 32, 
  },

  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#131124", 
    borderWidth: 1,
    borderColor: "#1f1c3a",
    width: "100%",
    paddingVertical: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
  },
  statBox: {
    flex: 1,
    alignItems: "center",
  },
  statNumero: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: "#8e8e93", 
    fontWeight: "500",
  },

  linhaDivisoriaVertical: {
    width: 1,
    height: 40,
    backgroundColor: "rgba(142, 142, 147, 0.2)",
  },
});
