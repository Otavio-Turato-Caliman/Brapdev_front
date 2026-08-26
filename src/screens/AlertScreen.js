import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE_ALERTAS = "@investmind_alertas";

export default function AlertScreen({ navigation }) {
  const [ticker, setTicker] = useState("");
  const [preco, setPreco] = useState("");
  const [tipo, setTipo] = useState("acima");
  const [alertas, setAlertas] = useState([]);

  useEffect(() => {
    carregarAlertas();
  }, []);

  // ================= CARREGAR ALERTAS =================

  const carregarAlertas = async () => {
    try {
      const dados = await AsyncStorage.getItem(CHAVE_ALERTAS);

      if (dados) {
        setAlertas(JSON.parse(dados));
      } else {
        setAlertas([]);
      }
    } catch (error) {
      console.log("Erro ao carregar alertas:", error);

      Alert.alert(
        "Erro",
        "Não foi possível carregar os alertas."
      );
    }
  };

  // ================= SALVAR ALERTAS =================

  const salvarAlertas = async (novosAlertas) => {
    try {
      await AsyncStorage.setItem(
        CHAVE_ALERTAS,
        JSON.stringify(novosAlertas)
      );

      setAlertas(novosAlertas);

      return true;
    } catch (error) {
      console.log("Erro ao salvar alertas:", error);

      Alert.alert(
        "Erro",
        "Não foi possível salvar os alertas."
      );

      return false;
    }
  };

  // ================= CRIAR ALERTA =================

  const criarAlerta = async () => {
    const tickerFormatado = ticker
      .trim()
      .toUpperCase();

    const precoFormatado = preco
      .trim()
      .replace(",", ".");

    if (tickerFormatado === "") {
      Alert.alert(
        "Atenção",
        "Digite o ticker da ação."
      );
      return;
    }

    if (precoFormatado === "") {
      Alert.alert(
        "Atenção",
        "Digite o preço desejado."
      );
      return;
    }

    const valorNumerico = Number(precoFormatado);

    if (
      isNaN(valorNumerico) ||
      valorNumerico <= 0
    ) {
      Alert.alert(
        "Atenção",
        "Digite um preço válido."
      );
      return;
    }

    // Verifica se já existe um alerta igual
    const alertaExistente = alertas.some(
      (alerta) =>
        alerta.ticker === tickerFormatado &&
        alerta.preco === valorNumerico &&
        alerta.tipo === tipo
    );

    if (alertaExistente) {
      Alert.alert(
        "Alerta já cadastrado",
        "Você já possui esse alerta cadastrado."
      );
      return;
    }

    const novoAlerta = {
      id: Date.now().toString(),
      ticker: tickerFormatado,
      preco: valorNumerico,
      tipo: tipo,
      ativo: true,
      criadoEm: new Date().toISOString(),
    };

    const novosAlertas = [
      novoAlerta,
      ...alertas,
    ];

    const salvo = await salvarAlertas(
      novosAlertas
    );

    if (!salvo) {
      return;
    }

    setTicker("");
    setPreco("");
    setTipo("acima");

    Alert.alert(
      "Alerta cadastrado",
      `O alerta de ${tickerFormatado} foi cadastrado com sucesso.`
    );
  };

  // ================= EXCLUIR ALERTA =================

  const excluirAlerta = async (id) => {
    const novosAlertas = alertas.filter(
      (alerta) => alerta.id !== id
    );

    try {
      await AsyncStorage.setItem(
        CHAVE_ALERTAS,
        JSON.stringify(novosAlertas)
      );

      setAlertas(novosAlertas);

      Alert.alert(
        "Alerta excluído",
        "O alerta foi removido com sucesso."
      );
    } catch (error) {
      console.log(
        "Erro ao excluir alerta:",
        error
      );

      Alert.alert(
        "Erro",
        "Não foi possível excluir o alerta."
      );
    }
  };

  // ================= CONFIRMAR EXCLUSÃO =================

  const confirmarExclusao = (id) => {
    Alert.alert(
      "Excluir alerta",
      "Deseja realmente excluir este alerta?",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => excluirAlerta(id),
        },
      ]
    );
  };

  // ================= FORMATAR PREÇO =================

  const formatarPreco = (valor) => {
    return Number(valor)
      .toFixed(2)
      .replace(".", ",");
  };

  // ================= TELA =================

  return (
    <View style={styles.container}>
      {/* ================= HEADER ================= */}

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <Text style={styles.backText}>
            ‹
          </Text>
        </TouchableOpacity>

        <View>
          <Text style={styles.title}>
            Meus alertas
          </Text>

          <Text style={styles.subtitle}>
            Configure alertas de preço
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ================= CADASTRO ================= */}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Criar novo alerta
          </Text>

          <Text style={styles.label}>
            Ticker da ação
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ex: PETR4"
            placeholderTextColor="#9AA4B2"
            value={ticker}
            onChangeText={setTicker}
            autoCapitalize="characters"
            maxLength={10}
          />

          <Text style={styles.label}>
            Preço
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ex: 35,00"
            placeholderTextColor="#9AA4B2"
            value={preco}
            onChangeText={setPreco}
            keyboardType="decimal-pad"
          />

          <Text style={styles.label}>
            Condição
          </Text>

          <View style={styles.conditionArea}>
            <TouchableOpacity
              style={[
                styles.conditionButton,
                tipo === "acima" &&
                  styles.conditionActive,
              ]}
              onPress={() => setTipo("acima")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.conditionText,
                  tipo === "acima" &&
                    styles.conditionTextActive,
                ]}
              >
                ▲ Acima de
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.conditionButton,
                tipo === "abaixo" &&
                  styles.conditionActive,
              ]}
              onPress={() => setTipo("abaixo")}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.conditionText,
                  tipo === "abaixo" &&
                    styles.conditionTextActive,
                ]}
              >
                ▼ Abaixo de
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.createButton}
            onPress={criarAlerta}
            activeOpacity={0.8}
          >
            <Text style={styles.createButtonText}>
              Cadastrar alerta
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================= TÍTULO DA LISTA ================= */}

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Alertas cadastrados
            </Text>

            <Text style={styles.sectionSubtitle}>
              {alertas.length}{" "}
              {alertas.length === 1
                ? "alerta cadastrado"
                : "alertas cadastrados"}
            </Text>
          </View>
        </View>

        {/* ================= LISTA ================= */}

        {alertas.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>
              🔔
            </Text>

            <Text style={styles.emptyTitle}>
              Nenhum alerta cadastrado
            </Text>

            <Text style={styles.emptyText}>
              Crie um alerta acima para acompanhar
              o preço de uma ação.
            </Text>
          </View>
        ) : (
          alertas.map((alerta) => (
            <View
              key={alerta.id}
              style={styles.alertCard}
            >
              <View style={styles.alertLeft}>
                <View style={styles.alertIconBox}>
                  <Text style={styles.alertIcon}>
                    🔔
                  </Text>
                </View>

                <View style={styles.alertInfo}>
                  <Text style={styles.alertTicker}>
                    {alerta.ticker}
                  </Text>

                  <Text style={styles.alertCondition}>
                    {alerta.tipo === "acima"
                      ? "Acima de"
                      : "Abaixo de"}
                  </Text>

                  <Text style={styles.alertPrice}>
                    R${" "}
                    {formatarPreco(
                      alerta.preco
                    )}
                  </Text>
                </View>
              </View>

              {/* BOTÃO EXCLUIR */}

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() =>
                  confirmarExclusao(alerta.id)
                }
                activeOpacity={0.7}
              >
                <Text style={styles.deleteText}>
                  Excluir
                </Text>
              </TouchableOpacity>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
  },

  header: {
    height: 86,
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E8ECF2",
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: "#F1F4F8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  backText: {
    fontSize: 32,
    color: "#285EAA",
    marginTop: -3,
  },

  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#25364D",
  },

  subtitle: {
    fontSize: 11,
    color: "#8994A4",
    marginTop: 3,
  },

  content: {
    padding: 16,
    paddingBottom: 40,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    elevation: 3,
    shadowColor: "#182230",
    shadowOpacity: 0.07,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#25364D",
    marginBottom: 20,
  },

  label: {
    fontSize: 11,
    fontWeight: "700",
    color: "#667085",
    marginBottom: 7,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: "#DCE2EA",
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#172033",
    marginBottom: 17,
    backgroundColor: "#FAFBFC",
  },

  conditionArea: {
    flexDirection: "row",
    marginBottom: 20,
  },

  conditionButton: {
    flex: 1,
    height: 46,
    borderWidth: 1,
    borderColor: "#D8DEE7",
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 7,
  },

  conditionActive: {
    backgroundColor: "#EAF1FB",
    borderColor: "#285EAA",
  },

  conditionText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#667085",
  },

  conditionTextActive: {
    color: "#285EAA",
  },

  createButton: {
    height: 50,
    backgroundColor: "#285EAA",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },

  createButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },

  sectionHeader: {
    marginTop: 25,
    marginBottom: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#25364D",
  },

  sectionSubtitle: {
    fontSize: 10,
    color: "#8B95A4",
    marginTop: 3,
  },

  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 25,
    alignItems: "center",
  },

  emptyIcon: {
    fontSize: 30,
    marginBottom: 10,
  },

  emptyTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#344054",
  },

  emptyText: {
    fontSize: 11,
    color: "#8994A4",
    textAlign: "center",
    marginTop: 6,
    lineHeight: 17,
  },

  alertCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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

  alertLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  alertIconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: "#EAF1FB",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },

  alertIcon: {
    fontSize: 20,
  },

  alertInfo: {
    flex: 1,
  },

  alertTicker: {
    fontSize: 16,
    fontWeight: "800",
    color: "#25364D",
  },

  alertCondition: {
    fontSize: 10,
    color: "#8994A4",
    marginTop: 3,
  },

  alertPrice: {
    fontSize: 14,
    fontWeight: "800",
    color: "#285EAA",
    marginTop: 2,
  },

  deleteButton: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 8,
    backgroundColor: "#FCEBEA",
  },

  deleteText: {
    fontSize: 10,
    fontWeight: "800",
    color: "#C6534D",
  },
});