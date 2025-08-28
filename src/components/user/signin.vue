<template>
  <div class="signin_container">

    <!-- Loader -->
     <div class="text-center" v-show="userStore.loading">
        <v-progress-circular indeterminate color="primary"></v-progress-circular>
     </div>

     <Form  @submit="onSubmit" :validation-schema="formSchema" v-show="!userStore.loading">
      <h1 v-text="!type ? 'Sign in':'Register'"></h1>
       
      <div class="form-group">
        <Field 
        name="email"
        :value="'shiva@gmail.com'"  
        v-slot="{field,errors,errorMessage}"
        >
        <input 
        type="text"
        class="form-control"
        placeholder="Enter your Email"
        v-bind="field"
        :class="{'is-invalid': errors.length !== 0} "
        >
        <div
            class="input_alert"
            v-if="errors.length !== 0"
        >
            <span>{{ errorMessage }}</span>
        </div>
        
      </Field>
       <Field 
        name="password"
        :value="'testing123'"  
        v-slot="{field,errors,errorMessage}"
        >
        <input 
        type="password"
        class="form-control"
        placeholder="Enter your Password"
        v-bind="field"
        :class="{'is-invalid': errors.length !== 0} "
        >
        <div
            class="input_alert"
            v-if="errors.length !== 0"
        >
            <span>{{ errorMessage }}</span>
        </div>
        
      </Field>
      <button type="submit"
              class="btn mb-3 btn-block"
              v-text="!type ? 'Sign In':'Register'"
      ></button>

      <hr />
      <div class="form_swap" @click="type = !type">
        <div v-if="!type">
          Don't have an account? <span>Register</span>
        </div>
        <div v-else>
          Already have an account? <span>Sign In</span>
        </div>

      </div>
      
      </div>
      
      </Form>


  </div>
  
</template>

<script setup>
  import {Field ,Form } from 'vee-validate';
  import * as yup from 'yup';
  import {ref} from 'vue';

  /// AUTH STORE
  import { useUserStore } from '@/stores/user';
  const userStore = useUserStore();

  const type = ref(false);
  const formSchema = yup.object({
    email: yup.string().required('The email is required').email('Not a valid email'),
    password: yup.string().required('The password is required')
  });

  function onSubmit(values,{resetForm}) {
    if(type.value) {
      
    } else {
      
    }
    
    userStore.register(values);
    resetForm();
  }

</script>