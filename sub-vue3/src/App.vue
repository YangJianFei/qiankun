<!--
 * @Description:   
 * @Author: YangJianFei 1294485765@qq.com
 * @Date: 2024-09-03 17:00:42
 * @LastEditTime: 2025-08-14 15:17:31
 * @LastEditors: YangJianFei 1294485765@qq.com
 * @FilePath: /qiankun/sub-vue3/src/App.vue
-->
<template>
  <div id="app">
    <div id="nav">
      <router-link to="/">Home</router-link> |
      <router-link to="/about">About</router-link>
    </div>
    <router-view />
    <span @click="onClick">show</span>
    <baidu-map
      v-if="show"
      class="map"
      :zoom="mapZoom"
      :center="mapCenter"
      :scroll-wheel-zoom="true"
    ></baidu-map>
  </div>
</template>

<script setup>
import { ref } from "vue";

const show = ref(false);
const mapCenter = ref({ lng: 116.404, lat: 39.915 });
const mapZoom = ref(15);
console.log("map:");

const onClick = () => {
  show.value = true;
};
</script>

<style lang="less">
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}

#nav {
  padding: 30px;

  a {
    font-weight: bold;
    color: #2c3e50;

    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
.map {
  height: 400px;
}
</style>
