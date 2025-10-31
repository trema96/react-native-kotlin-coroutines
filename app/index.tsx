import {Button, Text, View} from "react-native";
import {awaitManyPromisesKotlin} from "./kotlinlib/KotlinModule.mjs";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Press to launch an await of many already resolve promises on kotlin using coroutines or plain js. Check app logs.</Text>
      <Button title="Try await (js)" onPress={ () => measure(awaitManyPromisesJs) }/>
      <Button title="Try await coroutines (kt)" onPress={ () => measure(awaitManyPromisesKotlin) }/>
      <Button title="Try await setTimeout (js)" onPress={ () => measure(awaitManySetTimeout) }/>
    </View>
  );
}

async function measure(block: () => Promise<void>) {
  console.log("Starting")
  const start = performance.now()
  await block()
  console.log(`Took ${performance.now() - start} ms`)
}

async function awaitManyPromisesJs() {
  for (let i = 0; i < 100_000; i++) {
    if (i % 1_000 === 0) console.log(i)
    await Promise.resolve()
  }
}

async function awaitManySetTimeout() {
  for (let i = 0; i < 1000; i++) {
    if (i % 10 === 0) console.log(i)
    await new Promise((r) => setTimeout(r, 0))
  }
}