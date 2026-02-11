import { router } from "expo-router";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Inicial() {
  return (
    <>
      <View style={s.wrap}>
        <Text style={s.title}>Consumo da API do Dragon Ball</Text>
      </View>
      <View style={s.wrap}>
        <Image style={s.logo} source={require("@/assets/images/logo.webp")} />
      </View>
      <View style={s.wrap}>
        <TouchableOpacity
          style={s.btn}
          onPress={() => {
            router.push("/list");
          }}
        >
          <Text style={s.btnT}>Visitar API</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const s = StyleSheet.create({
  wrap: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
  },

  btn: {
    backgroundColor: "#ff9100",
    borderRadius: 999,
    paddingHorizontal: 15,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 4,
    borderBottomColor: "#705522",
    marginTop: 50,
  },

  btnT: {
    fontSize: 18,
    alignItems: "center",
    fontWeight: 700,
    color: "#000000",
    textShadowRadius: 0,
    textShadowColor: "#000000",
    padding: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: 700,
    letterSpacing: 2,
  },

  logo: {
    height: 300,
    width: 300,
  },
});
