import { Image } from "expo-image";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import {
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function List() {
  const [personagens, setPersonagens] = useState([] as any);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const bg = require("@/assets/images/Corpo.png");

  const fetchCharacters = async () => {
    try {
      const response = await fetch(
        "https://dragonball-api.com/api/characters?page=" + page,
      );
      const data = await response.json();
      setPersonagens((prev: any) => [...(prev || []), ...data.items]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (page > 0 && page < 7) {
      fetchCharacters();
    }
  }, [page]);

  return (
    <View style={s.screen}>
      <Text style={s.title}>lista de personagens</Text>
      {loading ? (
        <View style={s.wrapImage}>
          <Image
            style={s.loading}
            source={require("@/assets/images/loading.gif")}
          />
        </View>
      ) : (
        <FlatList
          data={personagens}
          renderItem={({ item }) => {
            return (
              <>
                <Link href={`/modal/${item.id}`} style={s.link}>
                  <View style={s.wrapcards}>
                    <ImageBackground
                      style={s.bg}
                      source={bg}
                      resizeMode="cover"
                    >
                      <Text style={s.name}>{item.name}</Text>
                      <Text>{item.ki}</Text>
                      <Image
                        style={s.img}
                        contentFit="cover"
                        source={{ uri: item.image }}
                      ></Image>
                    </ImageBackground>
                  </View>
                </Link>
              </>
            );
          }}
          onEndReached={loading ? null : () => setPage((prev) => prev + 1)}
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
  },

  wrapcards: {
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    marginTop: 10,
    marginHorizontal: 15,
    height: 400,
    width: 350,
    borderRadius: 30,
    backgroundColor: "#11cc0049",
  },

  title: {
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    fontWeight: 700,
    width: "100%",
  },

  img: {
    flex: 1,
    width: "50%",
  },

  name: {
    fontWeight: 700,
    fontSize: 22,
  },

  loading: {
    width: 80,
    height: 80,
  },

  wrapImage: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  input: {
    borderWidth: 5,
  },

  bg: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "auto",
  },
});
