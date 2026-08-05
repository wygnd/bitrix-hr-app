<script setup lang="ts"></script>

<template>
  <B24App>
    <B24Container
        :b24ui="{
          base: 'max-w-[1800px] px-0- sm:px-0- lg:px-0-',
      }"
    >
      <RouterView/>
    </B24Container>
  </B24App>
</template>
