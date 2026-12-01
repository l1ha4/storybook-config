// Some package managers run prepare even when devDependencies are omitted.
const husky = await import('husky').catch(error => {
  if (error.code !== 'ERR_MODULE_NOT_FOUND') {
    throw error
  }
})

const message = husky?.default()

if (message) {
  console.log(message)
}
