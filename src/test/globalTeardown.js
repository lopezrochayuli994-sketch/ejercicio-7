export default async () => {
  if (global.__MONGOINSTANCE) {
    await global.__MONGOINSTANCE.stop()
  }
}
