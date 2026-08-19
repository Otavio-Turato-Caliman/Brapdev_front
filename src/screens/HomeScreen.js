import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

export default function HomeScreen({ navigation }) {
  const [ticker, setTicker] = useState("");
  const [pesquisa, setPesquisa] = useState("PETR4");

  const buscarAcao = () => {
    if (ticker.trim() === "") {
      Alert.alert("Atenção", "Digite o ticker da ação.");
      return;
    }

    setPesquisa(ticker.toUpperCase().trim());
    setTicker("");
  };

  return (
    <View style={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.logo}>📈 InvestMind</Text>

        <TouchableOpacity>
          <Text style={styles.menu}>☰</Text>
        </TouchableOpacity>
      </View>

      {/* CONTEÚDO */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* PESQUISA */}
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder="Digite o ticker (ex: MGLU3)..."
            placeholderTextColor="#8A8A8A"
            value={ticker}
            onChangeText={setTicker}
            autoCapitalize="characters"
          />

          <TouchableOpacity
            style={styles.searchButton}
            onPress={buscarAcao}
          >
            <Text style={styles.searchButtonText}>Buscar</Text>
          </TouchableOpacity>
        </View>

        {/* CARD PRINCIPAL */}
        <View style={styles.stockCard}>
          <View style={styles.stockHeader}>
            <View style={styles.stockIcon}>
              <Text style={styles.stockIconText}>📈</Text>
            </View>

            <View style={styles.stockInfo}>
              <Text style={styles.ticker}>{pesquisa}</Text>
              <Text style={styles.company}>Petrobras PN</Text>
            </View>

            <Text style={styles.more}>⋮</Text>
          </View>

          <Text style={styles.label}>Cotação Atual</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>R$ 34,00</Text>

            <View style={styles.positiveBadge}>
              <Text style={styles.positiveText}>▲ 1,50%</Text>
            </View>
          </View>

          <View style={styles.statusRow}>
            <Text style={styles.connected}>Conectado</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.favoriteButton}>
              <Text style={styles.favoriteText}>☆ Favorito</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.alertButton}
              onPress={() => navigation.navigate("Alert")}
            >
              <Text style={styles.alertButtonText}>🔔 Criar Alerta</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* FAVORITOS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Favoritos</Text>

          <TouchableOpacity>
            <Text style={styles.seeAll}>Ver todos</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.favoriteList}
        >
          <View style={styles.favoriteCard}>
            <Text style={styles.favoriteTicker}>MGLU3</Text>
            <Text style={styles.favoritePrice}>R$ 2,10</Text>
            <Text style={styles.negative}>▼ -0,50%</Text>
          </View>

          <View style={styles.favoriteCard}>
            <Text style={styles.favoriteTicker}>ITUB4</Text>
            <Text style={styles.favoritePrice}>R$ 32,15</Text>
            <Text style={styles.positive}>▲ +1,20%</Text>
          </View>

          <View style={styles.favoriteCard}>
            <Text style={styles.favoriteTicker}>VALE3</Text>
            <Text style={styles.favoritePrice}>R$ 58,90</Text>
            <Text style={styles.positive}>▲ +0,80%</Text>
          </View>
        </ScrollView>
      </ScrollView>

      {/* MENU INFERIOR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.activeNav}>
          <Text style={styles.navIcon}>⌂</Text>
          <Text style={styles.activeNavText}>Cotações</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Alert")}
        >
          <Text style={styles.navIcon}>🔔</Text>
          <Text style={styles.navText}>Alertas</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F5F8",
  },

  header: {
    height: 80,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#294A73",
  },

  menu: {
    fontSize: 24,
    color: "#374151",
  },

  scroll: {
    padding: 16,
    paddingBottom: 100,
  },

  searchContainer: {
    flexDirection: "row",
    marginBottom: 16,
  },

  input: {
    flex: 1,
    height: 48,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D9DEE7",
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 13,
    marginRight: 8,
    color: "#172033",
  },

  searchButton: {
    width: 82,
    height: 48,
    backgroundColor: "#2459A6",
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },

  searchButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  stockCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 16,
    elevation: 3,
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  stockHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  stockIcon: {
    width: 48,
    height: 48,
    backgroundColor: "#F3F7FC",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  stockIconText: {
    fontSize: 20,
  },

  stockInfo: {
    flex: 1,
  },

  ticker: {
    fontSize: 18,
    fontWeight: "700",
    color: "#25364D",
  },

  company: {
    fontSize: 12,
    color: "#7B8492",
    marginTop: 3,
  },

  more: {
    fontSize: 24,
    color: "#8A93A0",
  },

  label: {
    marginTop: 18,
    fontSize: 12,
    color: "#7A8594",
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 5,
  },

  price: {
    fontSize: 24,
    fontWeight: "800",
    color: "#27364A",
  },

  positiveBadge: {
    backgroundColor: "#E3F5EE",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 5,
  },

  positiveText: {
    color: "#278260",
    fontSize: 12,
    fontWeight: "700",
  },

  statusRow: {
    alignItems: "flex-end",
    marginTop: -2,
  },

  connected: {
    color: "#3478C7",
    fontSize: 10,
  },

  actions: {
    flexDirection: "row",
    marginTop: 12,
  },

  favoriteButton: {
    flex: 1,
    height: 44,
    borderWidth: 1,
    borderColor: "#D9DEE7",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },

  favoriteText: {
    color: "#4B5563",
    fontWeight: "600",
    fontSize: 13,
  },

  alertButton: {
    flex: 1,
    height: 44,
    backgroundColor: "#2459A6",
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
  },

  alertButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#27364A",
  },

  seeAll: {
    fontSize: 12,
    fontWeight: "600",
    color: "#2459A6",
  },

  favoriteList: {
    flexDirection: "row",
  },

  favoriteCard: {
    width: 125,
    backgroundColor: "#FFFFFF",
    borderRadius: 8,
    padding: 14,
    marginRight: 10,
    elevation: 2,
  },

  favoriteTicker: {
    fontWeight: "700",
    color: "#354052",
    fontSize: 15,
  },

  favoritePrice: {
    marginTop: 8,
    fontSize: 13,
    color: "#596579",
  },

  positive: {
    marginTop: 6,
    color: "#2D8B68",
    fontSize: 12,
    fontWeight: "700",
  },

  negative: {
    marginTop: 6,
    color: "#C0524C",
    fontSize: 12,
    fontWeight: "700",
  },

  bottomNav: {
    height: 80,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },

  activeNav: {
    width: 110,
    height: 52,
    backgroundColor: "#2459A6",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  navItem: {
    width: 110,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },

  navIcon: {
    fontSize: 17,
  },

  activeNavText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 12,
    marginTop: 3,
  },

  navText: {
    color: "#5C6778",
    fontWeight: "600",
    fontSize: 12,
    marginTop: 3,
  },
});