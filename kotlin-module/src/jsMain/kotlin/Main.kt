package org.example

import kotlinx.coroutines.GlobalScope
import kotlinx.coroutines.await
import kotlinx.coroutines.promise
import kotlin.js.Promise

@JsExport
fun awaitManyPromisesKotlin() = GlobalScope.promise {
	repeat(1000) {
		if (it % 10 == 0) println(it)
		Promise.resolve(0).await()
	}
}