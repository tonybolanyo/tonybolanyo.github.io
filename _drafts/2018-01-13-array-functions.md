---
layout: post
title: Funciones de arrays en JavaScript
description: Este artículo compara las funciones foreach, filter, map y cómo funcionan en JavaScript. Todas son útiles pero ¿cuando debemos usar cada una de ellas?
excerpt: Este artículo compara las funciones foreach, filter, map y cómo funcionan en JavaScript. Todas son útiles pero ¿cuando debemos usar cada una de ellas?
image: "/images/2018-01/array-functions.png"
tags: [javascript, array, es6]
---

JavaScript pone a nuestra disposición varias funciones muy útiles a la hora de tratar los datos contenidos en un array. Este artículo muestra el funcionamiento de los métodos `forEach()`, `filter()`, `map()` y `reduce()`, tratando de diferenciar en qué caso nos interesa utilizar cada uno de ellos.

# El método `forEach()`

Vamos a comenzar con el que yo creo más intuitivo que es `forEach()` que básicamente nos permite recorrer los elementos del array como haríamos con un bucle `for` clásico. Por ejemplo, si tu modo habitual de recorrer los elementos de un array es:

```js
matriz = ['uno', 'dos', 'tres', 'cuatro'];
for (let i = 0; i < matriz.length; i++) {
  console.log(matriz[i]);
}
```

Podemos reescribirlo de la forma más sencilla con un bucle forEach() de la siguiente manera:

```js
matriz = ['uno', 'dos', 'tres', 'cuatro'];
matriz.forEach( elem => console.log(elem) );
```

En ambos casos el resultado en la consola será el mismo:

```
uno
dos
tres
cuatro
```

En este caso he utilizado la versión más simplificada de la función arrow. En realidad la función callback recibe dos parámetros, elemento e índice, así que en una versión más completa podriamos escribir:

```js
matriz = ['uno', 'dos', 'tres', 'cuatro'];
matriz.forEach( (elem, index) => {
    console.log(`El índice ${index} contiene el elemento ${elem}`); 
});
```

Esta vez el resultado será:

```
El índice 0 contiene el elemento uno
El índice 1 contiene el elemento dos
El índice 2 contiene el elemento tres
El índice 3 contiene el elemento cuatro
```
