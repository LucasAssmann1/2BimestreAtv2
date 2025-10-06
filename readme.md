# 🏦 Sistema de Abertura de Conta Bancária (React Native/Expo)

Este é um projeto de exemplo desenvolvido em React Native com TypeScript, utilizando o framework Expo, para simular um formulário de abertura de conta bancária. O projeto demonstra boas práticas de componentização, gestão de estado e tipagem com TypeScript.

---

## 💻 Autores

* **Lucas de Oliveira Assmann**
* **Paulo Alfeu Scherbai Martins**

---

## 🛠️ Tecnologias Utilizadas

* **React Native**
* **Expo**
* **TypeScript (TSX)**
* **@react-native-community/slider** (Para o componente de Limite)
* **@react-native-picker/picker** (Para o componente de Seleção de Sexo)

---

## 📂 Estrutura do Projeto

O código foi dividido em módulos para garantir organização e reusabilidade:

* `App.tsx`: Ponto de entrada principal do React Native (mantido simples).
* `app/`: Pasta de roteamento do Expo Router, onde o `index.tsx` carrega a aplicação.
* `components/ContaForm.tsx`: Componente principal que contém toda a lógica de estado, *handlers*, validação e submissão do formulário.
* `components/ResumoConta.tsx`: Componente de apresentação puro para exibir os dados de sucesso.
* `types/index.ts`: Arquivo que define todas as interfaces (`FormData`, `FormErrors`) para o TypeScript.

---

## 🚀 Como Executar o Projeto

Siga os passos abaixo para baixar as dependências e iniciar o aplicativo.

### 1. Pré-requisitos

Certifique-se de ter o **Node.js** (que inclui o `npm` e o `npx`) instalado em sua máquina.

### 2. Instalação de Dependências

No terminal, na pasta raiz do projeto, instale todos os pacotes:

```bash
npm install
```
### 3. Instalação de Bibliotecas Externas

Este projeto utiliza o Slider e o Picker, que foram movidos para pacotes da comunidade e precisam ser instalados separadamente:

```bash
npx expo install @react-native-community/slider @react-native-picker/picker
```

### 4. Iniciar o Aplicativo

Para iniciar o servidor de desenvolvimento (Metro Bundler) e carregar o aplicativo, use o comando:

```bash
npx expo start
```