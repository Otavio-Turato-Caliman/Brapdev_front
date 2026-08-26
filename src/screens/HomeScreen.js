import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Dimensions,
} from "react-native";

const { width } = Dimensions.get("window");

const ACOES = {
  PETR4: {
    ticker: "PETR4",
    empresa: "Petrobras PN",
    preco: "R$ 34,00",
    variacao: "+1,50%",
    positiva: true,
  },
  MGLU3: {
    ticker: "MGLU3",
    empresa: "Magazine Luiza ON",
    preco: "R$ 2,10",
    variacao: "-0,50%",
    positiva: false,
  },
  ITUB4: {
    ticker: "ITUB4",
    empresa: "Itaú Unibanco PN",
    preco: "R$ 32,15",
    variacao: "+1,20%",
    positiva: true,
  },
  VALE3: {
    ticker: "VALE3",
    empresa: "Vale ON",
    preco: "R$ 58,90",
    variacao: "+0,80%",
    positiva: true,
  },
};

const FAVORITOS_INICIAIS = [
  {
    ticker: "MGLU3",
    preco: "R$ 2,10",
    variacao: "-0,50%",
    positiva: false,
  },
  {
    ticker: "ITUB4",
    preco: "R$ 32,15",
    variacao: "+1,20%",
    positiva: true,
  },
  {
    ticker: "VALE3",
    preco: "R$ 58,90",
    variacao: "+0,80%",
    positiva: true,
  },
];

export default function HomeScreen({ navigation }) {
  const [ticker, setTicker] = useState("");
  const [pesquisa, setPesquisa] = useState("PETR4");
  const [favoritado, setFavoritado] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  const acao = ACOES[pesquisa] || {
    ticker: pesquisa,
    empresa: "Ação pesquisada",
    preco: "R$ --,--",
    variacao: "0,00%",
    positiva: true,
  };

  const buscarAcao = () => {
    const valor = ticker.trim().toUpperCase();

    if (valor === "") {
      Alert.alert(
        "Atenção",
        "Digite o ticker da ação para realizar a busca."
      );
      return;
    }

    setPesquisa(valor);
    setTicker("");
    setFavoritado(false);
    setMenuAberto(false);
  };

  const alternarFavorito = () => {
    setFavoritado(!favoritado);

    if (!favoritado) {
      Alert.alert(
        "Favorito adicionado",
        `${pesquisa} foi adicionada aos seus favoritos.`
      );
    } else {
      Alert.alert(
        "Favorito removido",
        `${pesquisa} foi removida dos seus favoritos.`
      );
    }
  };

  const abrirMenu = () => {
    setMenuAberto(!menuAberto);
  };

  const criarAlerta = () => {
    navigation.navigate("Alert");
  };

  return (
    <View style={styles.container}>
      {/* ================= HEADER ================= */}
      <View style={styles.header}>
        <View style={styles.logoArea}>
          <View style={styles.logoIcon}>
            <Text style={styles.logoIconText}>↗</Text>
          </View>

          <View>
            <Text style={styles.logo}>InvestMind</Text>
            <Text style={styles.logoSubtitle}>
              Mercado financeiro
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.menuButton}
          onPress={abrirMenu}
          activeOpacity={0.7}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>

        {menuAberto && (
          <View style={styles.menuDropdown}>
            <TouchableOpacity
              style={styles.menuOption}
              onPress={() => {
                setMenuAberto(false);
                Alert.alert(
                  "InvestMind",
                  "Painel de investimentos"
                );
              }}
            >
              <Text style={styles.menuOptionIcon}>◉</Text>
              <Text style={styles.menuOptionText}>
                Painel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuOption}
              onPress={() => {
                setMenuAberto(false);
                navigation.navigate("Alert");
              }}
            >
              <Text style={styles.menuOptionIcon}>🔔</Text>
              <Text style={styles.menuOptionText}>
                Meus alertas
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.menuOption}
              onPress={() => {
                setMenuAberto(false);
                Alert.alert(
                  "Configurações",
                  "Configurações do aplicativo."
                );
              }}
            >
              <Text style={styles.menuOptionIcon}>⚙</Text>
              <Text style={styles.menuOptionText}>
                Configurações
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>

      {/* ================= CONTEÚDO ================= */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= BUSCA ================= */}
        <View style={styles.searchArea}>
          <Text style={styles.searchTitle}>
            Consulte uma ação
          </Text>

          <Text style={styles.searchSubtitle}>
            Digite o código da ação para acompanhar a cotação.
          </Text>

          <View style={styles.searchContainer}>
            <View style={styles.inputWrapper}>
              <Text style={styles.searchIcon}>⌕</Text>

              <TextInput
                style={styles.input}
                placeholder="Ex: PETR4, MGLU3, VALE3..."
                placeholderTextColor="#9AA4B2"
                value={ticker}
                onChangeText={setTicker}
                autoCapitalize="characters"
                returnKeyType="search"
                onSubmitEditing={buscarAcao}
              />
            </View>

            <TouchableOpacity
              style={styles.searchButton}
              onPress={buscarAcao}
              activeOpacity={0.8}
            >
              <Text style={styles.searchButtonText}>
                Buscar
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= CARD PRINCIPAL ================= */}
        <View style={styles.stockCard}>
          <View style={styles.stockHeader}>
            <View style={styles.stockIcon}>
              <Text style={styles.stockIconText}>↗</Text>
            </View>

            <View style={styles.stockInfo}>
              <View style={styles.tickerLine}>
                <Text style={styles.ticker}>
                  {acao.ticker}
                </Text>

                <View style={styles.marketBadge}>
                  <Text style={styles.marketBadgeText}>
                    B3
                  </Text>
                </View>
              </View>

              <Text style={styles.company}>
                {acao.empresa}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.moreButton}
              onPress={abrirMenu}
            >
              <Text style={styles.more}>⋮</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.divider} />

          <Text style={styles.label}>
            Cotação atual
          </Text>

          <View style={styles.priceRow}>
            <View>
              <Text style={styles.price}>
                {acao.preco}
              </Text>

              <Text style={styles.priceInfo}>
                Valor por ação
              </Text>
            </View>

            <View
              style={[
                styles.variationBadge,
                acao.positiva
                  ? styles.positiveBadge
                  : styles.negativeBadge,
              ]}
            >
              <Text
                style={[
                  styles.variationText,
                  acao.positiva
                    ? styles.positiveText
                    : styles.negativeText,
                ]}
              >
                {acao.positiva ? "▲ " : "▼ "}
                {acao.variacao}
              </Text>

              <Text
                style={[
                  styles.todayText,
                  acao.positiva
                    ? styles.positiveText
                    : styles.negativeText,
                ]}
              >
                hoje
              </Text>
            </View>
          </View>

          <View style={styles.connectionArea}>
            <View style={styles.connectionDot} />

            <Text style={styles.connected}>
              Dados conectados
            </Text>
          </View>

          {/* ================= AÇÕES ================= */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[
                styles.favoriteButton,
                favoritado && styles.favoriteButtonActive,
              ]}
              onPress={alternarFavorito}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.favoriteIcon,
                  favoritado && styles.favoriteIconActive,
                ]}
              >
                {favoritado ? "★" : "☆"}
              </Text>

              <Text
                style={[
                  styles.favoriteText,
                  favoritado && styles.favoriteTextActive,
                ]}
              >
                {favoritado
                  ? "Favoritado"
                  : "Adicionar aos favoritos"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.alertButton}
              onPress={criarAlerta}
              activeOpacity={0.8}
            >
              <Text style={styles.alertIcon}>
                🔔
              </Text>

              <Text style={styles.alertButtonText}>
                Criar alerta
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= RESUMO ================= */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>
              Mercado
            </Text>

            <Text style={styles.summaryValue}>
              Aberto
            </Text>
          </View>

          <View style={styles.summarySeparator} />

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>
              Última atualização
            </Text>

            <Text style={styles.summaryValue}>
              Agora
            </Text>
          </View>

          <View style={styles.summarySeparator} />

          <View style={styles.summaryItem}>
            <Text style={styles.summaryLabel}>
              Fonte
            </Text>

            <Text style={styles.summaryValue}>
              B3
            </Text>
          </View>
        </View>

        {/* ================= FAVORITOS ================= */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Favoritos
            </Text>

            <Text style={styles.sectionSubtitle}>
              Acompanhe suas ações
            </Text>
          </View>

          <TouchableOpacity
            onPress={() =>
              Alert.alert(
                "Favoritos",
                "Lista completa de favoritos."
              )
            }
          >
            <Text style={styles.seeAll}>
              Ver todos →
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.favoriteList}
        >
          {FAVORITOS_INICIAIS.map((item) => (
            <TouchableOpacity
              key={item.ticker}
              style={styles.favoriteCard}
              activeOpacity={0.8}
              onPress={() => {
                setPesquisa(item.ticker);
                setFavoritado(false);
              }}
            >
              <View style={styles.favoriteCardHeader}>
                <Text style={styles.favoriteTicker}>
                  {item.ticker}
                </Text>

                <Text
                  style={[
                    styles.favoriteArrow,
                    item.positiva
                      ? styles.positiveText
                      : styles.negativeText,
                  ]}
                >
                  {item.positiva ? "↗" : "↘"}
                </Text>
              </View>

              <Text style={styles.favoritePrice}>
                {item.preco}
              </Text>

              <View
                style={[
                  styles.favoriteVariation,
                  item.positiva
                    ? styles.favoritePositiveBg
                    : styles.favoriteNegativeBg,
                ]}
              >
                <Text
                  style={[
                    styles.favoriteVariationText,
                    item.positiva
                      ? styles.positiveText
                      : styles.negativeText,
                  ]}
                >
                  {item.positiva ? "▲ " : "▼ "}
                  {item.variacao}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* ================= INFORMAÇÃO ================= */}
        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Text style={styles.infoIconText}>
              i
            </Text>
          </View>

          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>
              Acompanhe o mercado
            </Text>

            <Text style={styles.infoText}>
              Pesquise ações pelo ticker e acompanhe suas
              principais informações em um só lugar.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ================= MENU INFERIOR ================= */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.activeNav}
          activeOpacity={0.9}
        >
          <Text style={styles.navIcon}>
            ◈
          </Text>

          <Text style={styles.activeNavText}>
            Cotações
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Alert")}
          activeOpacity={0.7}
        >
          <Text style={styles.navIcon}>
            🔔
          </Text>

          <Text style={styles.navText}>
            Alertas
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  /* ================= HEADER ================= */

  header: {
    height: 86,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 20,
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E8ECF2",
    zIndex: 10,
  },

  logoArea: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#EAF1FB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  logoIconText: {
    fontSize: 23,
    fontWeight: "800",
    color: "#285DA8",
  },

  logo: {
    fontSize: 21,
    fontWeight: "800",
    color: "#1D3557",
    letterSpacing: -0.4,
  },

  logoSubtitle: {
    fontSize: 10,
    color: "#8994A4",
    marginTop: 1,
  },

  menuButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#F4F6F9",
    alignItems: "center",
    justifyContent: "center",
  },

  menuIcon: {
    fontSize: 22,
    color: "#334155",
  },

  menuDropdown: {
    position: "absolute",
    right: 18,
    top: 72,
    width: 190,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 6,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    zIndex: 20,
  },

  menuOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 13,
  },

  menuOptionIcon: {
    width: 28,
    fontSize: 15,
  },

  menuOptionText: {
    color: "#344054",
    fontSize: 14,
    fontWeight: "600",
  },

  /* ================= SCROLL ================= */

  scroll: {
    padding: 16,
    paddingBottom: 120,
  },

  /* ================= BUSCA ================= */

  searchArea: {
    marginBottom: 18,
  },

  searchTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#25364D",
  },

  searchSubtitle: {
    marginTop: 4,
    fontSize: 12,
    color: "#7C8797",
  },

  searchContainer: {
    flexDirection: "row",
    marginTop: 14,
  },

  inputWrapper: {
    flex: 1,
    height: 52,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#DCE2EA",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 13,
    marginRight: 9,
  },

  searchIcon: {
    fontSize: 23,
    color: "#6D7888",
    marginRight: 7,
  },

  input: {
    flex: 1,
    height: 52,
    color: "#172033",
    fontSize: 13,
  },

  searchButton: {
    width: 88,
    height: 52,
    backgroundColor: "#285EAA",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
    shadowColor: "#285EAA",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  searchButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },

  /* ================= CARD AÇÃO ================= */

  stockCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    elevation: 4,
    shadowColor: "#182230",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 5,
    },
  },

  stockHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  stockIcon: {
    width: 50,
    height: 50,
    borderRadius: 13,
    backgroundColor: "#EAF1FB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  stockIconText: {
    fontSize: 27,
    fontWeight: "800",
    color: "#2B63AF",
  },

  stockInfo: {
    flex: 1,
  },

  tickerLine: {
    flexDirection: "row",
    alignItems: "center",
  },

  ticker: {
    fontSize: 20,
    fontWeight: "800",
    color: "#25364D",
  },

  marketBadge: {
    marginLeft: 8,
    backgroundColor: "#EEF2F7",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 5,
  },

  marketBadgeText: {
    fontSize: 9,
    fontWeight: "800",
    color: "#657185",
  },

  company: {
    fontSize: 12,
    color: "#8490A0",
    marginTop: 4,
  },

  moreButton: {
    width: 32,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  more: {
    fontSize: 25,
    color: "#8993A1",
  },

  divider: {
    height: 1,
    backgroundColor: "#EEF1F5",
    marginVertical: 17,
  },

  label: {
    fontSize: 11,
    color: "#8993A1",
    fontWeight: "600",
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 5,
  },

  price: {
    fontSize: 29,
    fontWeight: "900",
    color: "#25364D",
    letterSpacing: -0.5,
  },

  priceInfo: {
    fontSize: 10,
    color: "#9AA3B0",
    marginTop: 2,
  },

  variationBadge: {
    minWidth: 82,
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: "center",
  },

  positiveBadge: {
    backgroundColor: "#E7F6EF",
  },

  negativeBadge: {
    backgroundColor: "#FCEBEA",
  },

  variationText: {
    fontSize: 12,
    fontWeight: "800",
  },

  todayText: {
    fontSize: 9,
    marginTop: 1,
    fontWeight: "600",
  },

  positiveText: {
    color: "#16845F",
  },

  negativeText: {
    color: "#C6534D",
  },

  connectionArea: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 13,
  },

  connectionDot: {
    width: 7,
    height: 7,
    borderRadius: 5,
    backgroundColor: "#2DA477",
    marginRight: 6,
  },

  connected: {
    fontSize: 10,
    color: "#3286C9",
    fontWeight: "600",
  },

  /* ================= BOTÕES ================= */

  actions: {
    flexDirection: "row",
    marginTop: 17,
  },

  favoriteButton: {
    flex: 1,
    minHeight: 48,
    borderWidth: 1,
    borderColor: "#D8DEE7",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    marginRight: 8,
    paddingHorizontal: 8,
  },

  favoriteButtonActive: {
    backgroundColor: "#FFF8E5",
    borderColor: "#F0D47A",
  },

  favoriteIcon: {
    fontSize: 18,
    color: "#647184",
    marginRight: 6,
  },

  favoriteIconActive: {
    color: "#D89B00",
  },

  favoriteText: {
    color: "#536071",
    fontWeight: "700",
    fontSize: 11,
  },

  favoriteTextActive: {
    color: "#A97800",
  },

  alertButton: {
    flex: 1,
    minHeight: 48,
    backgroundColor: "#285EAA",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    paddingHorizontal: 8,
  },

  alertIcon: {
    fontSize: 15,
    marginRight: 6,
  },

  alertButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 11,
  },

  /* ================= RESUMO ================= */

  summaryContainer: {
    marginTop: 12,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
  },

  summaryItem: {
    flex: 1,
    alignItems: "center",
  },

  summaryLabel: {
    fontSize: 9,
    color: "#98A2B0",
  },

  summaryValue: {
    fontSize: 11,
    fontWeight: "700",
    color: "#344054",
    marginTop: 4,
  },

  summarySeparator: {
    width: 1,
    height: 27,
    backgroundColor: "#E9EDF2",
  },

  /* ================= FAVORITOS ================= */

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#25364D",
  },

  sectionSubtitle: {
    fontSize: 10,
    color: "#8B95A4",
    marginTop: 3,
  },

  seeAll: {
    fontSize: 11,
    fontWeight: "700",
    color: "#285EAA",
  },

  favoriteList: {
    paddingRight: 4,
  },

  favoriteCard: {
    width: Math.min(width * 0.38, 145),
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 14,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#EEF1F5",
    elevation: 2,
    shadowColor: "#182230",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  favoriteCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  favoriteTicker: {
    fontSize: 15,
    fontWeight: "800",
    color: "#35445A",
  },

  favoriteArrow: {
    fontSize: 17,
    fontWeight: "800",
  },

  favoritePrice: {
    marginTop: 12,
    fontSize: 14,
    color: "#5D6878",
    fontWeight: "600",
  },

  favoriteVariation: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 5,
  },

  favoritePositiveBg: {
    backgroundColor: "#EAF7F1",
  },

  favoriteNegativeBg: {
    backgroundColor: "#FCEDEC",
  },

  favoriteVariationText: {
    fontSize: 10,
    fontWeight: "800",
  },

  /* ================= INFO ================= */

  infoCard: {
    marginTop: 20,
    backgroundColor: "#EDF4FC",
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
  },

  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#D8E7F8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  infoIconText: {
    color: "#285EAA",
    fontWeight: "900",
    fontSize: 15,
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    fontSize: 11,
    fontWeight: "800",
    color: "#315579",
  },

  infoText: {
    fontSize: 10,
    color: "#66809D",
    lineHeight: 15,
    marginTop: 2,
  },

  /* ================= MENU INFERIOR ================= */

  bottomNav: {
    height: 82,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#E6EAF0",
    paddingHorizontal: 35,
  },

  activeNav: {
    width: 125,
    height: 55,
    backgroundColor: "#285EAA",
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },

  navItem: {
    width: 125,
    height: 55,
    alignItems: "center",
    justifyContent: "center",
  },

  navIcon: {
    fontSize: 17,
  },

  activeNavText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 11,
    marginTop: 4,
  },

  navText: {
    color: "#657184",
    fontWeight: "700",
    fontSize: 11,
    marginTop: 4,
  },
});