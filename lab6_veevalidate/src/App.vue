<script setup>
import { computed } from 'vue'
import { useField, useForm } from 'vee-validate'

useForm()

function validateEmail(value) {
  if (!value) {
    return 'Email is required'
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(value)) {
    return 'Email is invalid'
  }

  return true
}

function validatePassword(value) {
  if (!value) {
    return 'Password is required'
  }

  if (value.length < 8) {
    return 'Password is too short'
  }

  if (!/\d/.test(value)) {
    return 'Password must contain a number'
  }

  if (!/[a-z]/.test(value)) {
    return 'Password must contain a lowercase letter'
  }

  if (!/[A-Z]/.test(value)) {
    return 'Password must contain an uppercase letter'
  }

  if (!/[!@#$%^&*(),.?":{}|<>_\-+=]/.test(value)) {
    return 'Password must contain a special character'
  }

  return true
}

function validateAgreement(value) {
  return value === true || 'You must agree with license agreement'
}

const {
  value: email,
  errorMessage: emailError,
  meta: emailMeta
} = useField('email', validateEmail)

const {
  value: password,
  errorMessage: passwordError,
  meta: passwordMeta
} = useField('password', validatePassword)

const {
  value: agreement,
  errorMessage: agreementError,
  meta: agreementMeta
} = useField('agreement', validateAgreement, {
  type: 'checkbox',
  checkedValue: true,
  uncheckedValue: false
})

const passwordCriteria = computed(() => ({
  length: password.value && password.value.length >= 8,
  number: /\d/.test(password.value || ''),
  lowercase: /[a-z]/.test(password.value || ''),
  uppercase: /[A-Z]/.test(password.value || ''),
  special: /[!@#$%^&*(),.?":{}|<>_\-+=]/.test(password.value || '')
}))

const isEmailValid = computed(() => {
  return emailMeta.valid && email.value
})

const isPasswordValid = computed(() => {
  return passwordMeta.valid && password.value
})

const isAgreementValid = computed(() => {
  return agreement.value === true
})

const isFormValid = computed(() => {
  return isEmailValid.value && isPasswordValid.value && isAgreementValid.value
})

function register() {
  if (!isFormValid.value) {
    return
  }

  alert('Registration completed')
}
</script>

<template>
  <main class="container">
    <form class="form" @submit.prevent="register">
      <h1>Registration</h1>

      <div class="field">
        <label>Email</label>

        <input
          v-model="email"
          type="email"
          placeholder="example@mail.com"
          :class="{
            invalid: email && emailError,
            valid: email && !emailError
          }"
        />

        <p v-if="email && emailError" class="error">
          {{ emailError }}
        </p>
      </div>

      <div class="field">
        <label>Password</label>

        <input
          v-model="password"
          type="password"
          placeholder="Password"
          :class="{
            invalid: password && passwordError,
            valid: password && !passwordError
          }"
        />

        <p v-if="password && passwordError" class="error">
          {{ passwordError }}
        </p>

        <ul class="criteria">
          <li :class="{ done: passwordCriteria.length, failed: !passwordCriteria.length }">
            Длина не менее 8
          </li>

          <li :class="{ done: passwordCriteria.number, failed: !passwordCriteria.number }">
            Цифры
          </li>

          <li :class="{ done: passwordCriteria.lowercase, failed: !passwordCriteria.lowercase }">
            Буквы нижнего регистра
          </li>

          <li :class="{ done: passwordCriteria.uppercase, failed: !passwordCriteria.uppercase }">
            Буквы верхнего регистра
          </li>

          <li :class="{ done: passwordCriteria.special, failed: !passwordCriteria.special }">
            Спецсимволы
          </li>
        </ul>
      </div>

      <label class="checkbox">
        <input
          v-model="agreement"
          type="checkbox"
        />

        I agree with license agreement
      </label>

      <p v-if="agreementMeta.touched && agreementError" class="error">
        {{ agreementError }}
      </p>

      <button type="submit" :disabled="!isFormValid">
        Register
      </button>
    </form>
  </main>
</template>

<style scoped>
.container {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #1f1f1f;
  font-family: Arial, sans-serif;
}

.form {
  width: 420px;
  padding: 24px;
  background: #ffffff;
  color: #222222;
  border-radius: 10px;
}

h1 {
  text-align: center;
  margin-bottom: 24px;
  color: #222222;
}

.field {
  margin-bottom: 18px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
}

input[type='email'],
input[type='password'] {
  width: 100%;
  box-sizing: border-box;
  padding: 10px;
  color: #222222;
  background: #ffffff;
  border: 2px solid #cccccc;
  border-radius: 5px;
  font-size: 16px;
}

input.valid {
  border-color: green;
}

input.invalid {
  border-color: red;
}

.error {
  color: red;
  margin: 6px 0 0;
  font-size: 14px;
}

.criteria {
  margin: 10px 0 0;
  padding-left: 20px;
}

.criteria li {
  margin-bottom: 4px;
}

.done {
  color: green;
}

.failed {
  color: red;
}

.checkbox {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 16px;
  font-weight: normal;
}

button {
  width: 100%;
  padding: 10px;
  cursor: pointer;
  font-size: 16px;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}
</style>