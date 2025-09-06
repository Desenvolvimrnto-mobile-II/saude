// App.js
import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function App() {
  const [energia, setEnergia] = useState(3);
  const [sono, setSono] = useState(3);
  const [estresse, setEstresse] = useState(3);
  const [dica, setDica] = useState('');

  const avaliarSaude = () => {
    let pontuacao = energia + sono - estresse;
    let novaDica = '';

    if (energia <= 2 && estresse >= 4) {
      novaDica = "Seu nível de energia está baixo e o estresse alto. Tente uma pequena pausa para meditação ou uma caminhada leve de 10 minutos para clarear a mente.";
    } else if (sono <= 2) {
      novaDica = "A qualidade do seu sono parece baixa. Evite telas (celular, TV) uma hora antes de dormir e tente criar um ambiente escuro e silencioso.";
    } else if (pontuacao >= 5) {
      novaDica = "Você parece estar bem! Mantenha seus hábitos saudáveis. Que tal adicionar um novo hobby ou exercício leve para manter a energia em alta?";
    } else if (pontuacao >= 2 && pontuacao < 5) {
      novaDica = "Você está no caminho certo. Para melhorar ainda mais, certifique-se de beber bastante água durante o dia e fazer pequenas pausas no trabalho.";
    } else {
      novaDica = "Parece que você precisa de mais atenção ao seu bem-estar. Considere focar em uma boa noite de sono e em atividades que te relaxem, como ouvir música ou ler um livro.";
    }
    
    setDica(novaDica);
  };

  const renderPickerItems = () => {
    return [1, 2, 3, 4, 5].map((num) => (
      <Picker.Item key={num} label={String(num)} value={num} />
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Monitor de Saúde</Text>
        <Text style={styles.subtitle}>Avalie de 1 (muito baixo) a 5 (muito alto)</Text>

        <Text style={styles.label}>Nível de Energia</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={energia} onValueChange={(itemValue) => setEnergia(itemValue)}>
            {renderPickerItems()}
          </Picker>
        </View>

        <Text style={styles.label}>Qualidade do Sono</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={sono} onValueChange={(itemValue) => setSono(itemValue)}>
            {renderPickerItems()}
          </Picker>
        </View>

        <Text style={styles.label}>Nível de Estresse</Text>
        <View style={styles.pickerContainer}>
          <Picker selectedValue={estresse} onValueChange={(itemValue) => setEstresse(itemValue)}>
            {renderPickerItems()}
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={avaliarSaude}>
          <Text style={styles.buttonText}>Ver Minha Dica de Saúde</Text>
        </TouchableOpacity>

        {dica ? (
          <View style={styles.dicaContainer}>
            <Text style={styles.dicaTitle}>Sugestão para Você:</Text>
            <Text style={styles.dicaText}>{dica}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef5db',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4f6367',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7a9e9f',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 18,
    color: '#4f6367',
    marginBottom: 5,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#b8c6db',
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#fe5f55',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  dicaContainer: {
    marginTop: 30,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#fe5f55',
  },
  dicaTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4f6367',
    marginBottom: 10,
  },
  dicaText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
});
