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

export default function AlertScreen({ navigation }) {
  const [ticker, setTicker] = useState("");
  const [preco, setPreco] = useState("");
  const [condicao, setCondicao] = useState("subir");

  const [alertas, setAlertas] = useState([
    {
      id: 1,
      ticker: "PETR4",
      preco: "34,00",
      tipo: "Meta de Compra",
    },
  ]);

  const cadastrarAlerta = () => {
    if (ticker.trim() === "") {
      Alert.alert("Atenção", "Digite o ticker.");
      return;
    }

    if (preco.trim() === "") {
      Alert.alert("Atenção", "Digite o preço alvo.");
      return;
    }

    const novoAlerta = {
      id: Date.now(),
      ticker: ticker.toUpperCase(),
      preco: preco,
      tipo: condicao === "subir" ? "Atingir ou Subir" : "Atingir ou Cair",
    };

    setAlertas([...alertas, novoAlerta]);

    setTicker("");
    setPreco("");

    Alert.alert("Sucesso", "Alerta cadastrado com sucesso!");
  };

  const excluirAlerta = (id) => {
    setAlertas(alertas.filter((alerta) => alerta.id !== id));
  };

  return (
    <View style={styles.container}>
      {/* CABEÇALHO */}
      <View style={styles.header}>
        <Text style={styles.logo}>📈 InvestMind</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Alertas de Preço 🔔</Text>

        <Text style={styles.subtitle}>
          Gerencie notificações de mercado para otimizar suas operações.
        </Text>

        {/* CARD NOVO ALERTA */}
        <View style={styles.formCard}>
          <Text style={styles.formTitle}>Novo Alerta</Text>

          <Text style={styles.label}>ATIVO (TICKER)</Text>

          <TextInput
            style={styles.input}
            placeholder="Ex: PETR4"
            placeholderTextColor="#8A8A8A"
            value={ticker}
            onChangeText={setTicker}
            autoCapitalize="characters"
          />

          <Text style={styles.label}>PREÇO ALVO (R$)</Text>

          <TextInput
            style={styles.input}
            placeholder="0.00"
            placeholderTextColor="#8A8A8A"
            keyboardType="numeric"
            value={preco}
            onChangeText={setPreco}
          />

          <Text style={styles.label}>CONDIÇÃO</Text>

          <View style={styles.conditionContainer}>
            <TouchableOpacity
              style={[
                styles.conditionButton,
                condicao === "subir" && styles.conditionActive,
              ]}
              onPress={() => setCondicao("subir")}
            >
              <Text style={styles.upArrow}>↗</Text>

              <Text
                style={[
                  styles.conditionText,
                  condicao === "subir" && styles.conditionTextActive,
                ]}
              >
                Atingir ou Subir
              </Text>

              <Text
                style={[
                  styles.conditionSubText,
                  condicao === "subir" && styles.conditionTextActive,
                ]}
              >
                (Venda)
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.conditionButton,
                condicao === "cair" && styles.conditionDownActive,
              ]}
              onPress={() => setCondicao("cair")}
            >
              <Text style={styles.downArrow}>↘</Text>

              <Text
                style={[
                  styles.conditionText,
                  condicao === "cair" && styles.conditionTextActive,
                ]}
              >
                Atingir ou Cair
              </Text>

              <Text
                style={[
                  styles.conditionSubText,
                  condicao === "cair" && styles.conditionTextActive,
                ]}
              >
                (Compra)
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.registerButton}
            onPress={cadastrarAlerta}
          >
            <Text style={styles.registerButtonText}>
              Cadastrar Alerta
            </Text>
          </TouchableOpacity>
        </View>

        {/* ALERTAS ATIVOS */}
        <Text style={styles.activeTitle}>Seus Alertas Ativos</Text>

        {alertas.map((alerta) => (
          <View style={styles.alertCard} key={alerta.id}>
            <View style={styles.alertInfo}>
              <View style={styles.alertTickerRow}>
                <Text style={styles.alertTicker}>{alerta.ticker}</Text>

                <View style={styles.metaBadge}>
                  <Text style={styles.metaText}>{alerta.tipo}</Text>
                </View>
              </View>

              <Text style={styles.targetPrice}>
                Alvo: <Text style={styles.targetValue}>R$ {alerta.preco}</Text>
              </Text>
            </View>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => excluirAlerta(alerta.id)}
            >
              <Text style={styles.deleteText}>🗑</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {/* MENU INFERIOR */}
      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navItem}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.navIcon}>⌂</Text>
          <Text style={styles.navText}>Cotações</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.activeNav}>
          <Text style={styles.navIcon}>🔔</Text>
          <Text style={styles.activeNavText}>Alertas</Text>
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
    justifyContent: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },

  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: "#294A73",
  },

  scroll: {
    padding: 16,
    paddingBottom: 100,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#29384D",
  },

  subtitle: {
    fontSize: 12,
    color: "#6B7480",
    lineHeight: 18,
    marginTop: 8,
    marginBottom: 18,
  },

  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    padding: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  formTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#344154",
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingBottom: 12,
  },

  label: {
    fontSize: 10,
    fontWeight: "700",
    color: "#6C7684",
    marginBottom: 7,
    marginTop: 10,
  },

  input: {
    height: 46,
    borderWidth: 1,
    borderColor: "#D8DEE8",
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 14,
    backgroundColor: "#FAFBFC",
  },

  conditionContainer: {
    flexDirection: "row",
    marginTop: 5,
  },

  conditionButton: {
    flex: 1,
    minHeight: 82,
    borderWidth: 1,
    borderColor: "#D8DEE8",
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
    paddingVertical: 10,
  },

  conditionActive: {
    borderColor: "#D97706",
    backgroundColor: "#FFF9ED",
  },

  conditionDownActive: {
    borderColor: "#2D9A84",
    backgroundColor: "#F0FAF7",
  },

  conditionText: {
    fontSize: 12,
    color: "#445064",
    fontWeight: "600",
    marginTop: 4,
  },

  conditionTextActive: {
    fontWeight: "700",
  },

  conditionSubText: {
    fontSize: 11,
    color: "#6D7785",
    marginTop: 2,
  },

  upArrow: {
    fontSize: 18,
    color: "#D97706",
  },

  downArrow: {
    fontSize: 18,
    color: "#2D9A84",
  },

  registerButton: {
    height: 50,
    backgroundColor: "#2459A6",
    borderRadius: 6,
    marginTop: 18,
    alignItems: "center",
    justifyContent: "center",
  },

  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  activeTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3A4D",
    marginTop: 25,
    marginBottom: 12,
  },

  alertCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 9,
    padding: 15,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
  },

  alertInfo: {
    flex: 1,
  },

  alertTickerRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  alertTicker: {
    fontSize: 15,
    fontWeight: "800",
    color: "#344154",
    marginRight: 8,
  },

  metaBadge: {
    backgroundColor: "#E5F5EF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },

  metaText: {
    color: "#338469",
    fontSize: 10,
    fontWeight: "700",
  },

  targetPrice: {
    marginTop: 8,
    fontSize: 12,
    color: "#778191",
  },

  targetValue: {
    fontWeight: "800",
    color: "#344154",
  },

  deleteButton: {
    padding: 10,
  },

  deleteText: {
    fontSize: 18,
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