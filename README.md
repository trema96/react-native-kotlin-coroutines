# Sample of kotlin coroutines and react-native

The app has 3 buttons, to run many:
- Plain js await of already resolved promises
- Kotlin coroutines `.await()` of js promises
- Plain js await of promises resolved through setTimeout(0)

Plain js await of already resolved promises is almost instantaneous.

However, kotlin coroutines await will go through the SetTimeoutDispatcher, and on react native this is extremely slow.

You can see the performances are similar to plain js await of promises resolved through setTimeout(0), which confirms
that is the issue.

# Running

First time setup (before running on ios or android):

```bash
npm run setup
```

Running on ios:

```bash
npm run ios
```

Running on android:

1. Create `local.properties` in `./android` and set your sdk location

```properties
sdk.dir=/Users/me/Library/Android/sdk
```

2. run it. The building uses a specific version of ndk and will download it if you don't have it available, so the first run might take some time to start

```bash
npm run android
```