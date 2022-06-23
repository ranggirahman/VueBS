<template>
  <!-- use one element inside <tempelate> to combile Header, RV and Footer as single Div -->
  <div>
    <Header />
    <router-view />
    <Footer />
  </div>
  
</template>

<script>

import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'

export default {
  components: { Header, Footer },
}
</script>
