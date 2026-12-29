/** Clear user input only after the connected save has succeeded. */
export async function saveThenReset(save: () => Promise<unknown>, reset: () => void) {
  await save();
  reset();
}