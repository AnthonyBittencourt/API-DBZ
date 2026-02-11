import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

export default function Modal() {
  const local = useLocalSearchParams();
  const id = local.id;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCharacter = async () => {
    try {
      const response = await fetch(
        `https://dragonball-api.com/api/characters/${id}`,
      );
      const responseData = await response.json();
      setData([responseData]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchCharacter();
    }
  }, [id]);

  if (loading) {
    return (
      <>
        <View style={s.wrapImage}>
          <Image
            style={s.loading}
            source={require("@/assets/images/loading.gif")}
          />
        </View>
      </>
    );
  }

  return (
    <View style={s.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text style={s.infoName}>{item.name}:</Text>
            <View style={s.persBase}>
              <Text style={s.info}>Ki Base: {item.ki}</Text>
              <Text style={s.info}>Max Ki: {item.maxKi}</Text>
              <Text style={s.info}>Raça: {item.race}</Text>
              <Text style={s.info}>Planeta: {item.originPlanet.name}</Text>
            </View>
            <Text style={s.subtitle}>Transformações {item.name}</Text>

            <FlatList
              data={item.transformations}
              keyExtractor={(transformation) => transformation.id.toString()}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item: t }) => (
                <View style={s.card}>
                  <Image
                    source={{ uri: t.image }}
                    style={s.transformationImage}
                  />
                  <Text style={s.nameT}>{t.name}</Text>
                  <Text>KI: {t.ki}</Text>
                </View>
              )}
            />
          </View>
        )}
      />
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  info: {
    fontSize: 18,
    fontWeight: 500,
  },

  infoName: {
    fontSize: 32,
    fontWeight: 700,
    alignItems: "center",
  },

  persBase: {
    backgroundColor: "#ffa600",
    borderRadius: 5,
    alignItems: "center",
    borderWidth: 4,
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.39,
    shadowRadius: 10.3,

    elevation: 13,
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

  subtitle: {
    fontSize: 32,
    fontWeight: 700,
  },

  card: {
    alignItems: "center",
    borderWidth: 2,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 50,
    backgroundColor: "#9460007a",
    marginBottom: 20,
  },

  transformationImage: {
    height: 400,
    width: 200,
    borderRadius: 10,
  },

  nameT: {
    fontSize: 24,
    color: "#ffffff",
    fontWeight: 600,
    borderBottomWidth: 2,
    borderBottomColor: "white",
    textShadowColor: "#ffd000",
    textShadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0,
    textShadowRadius: 12.35,

    elevation: 19,
  },
});
