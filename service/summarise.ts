import {SummariseApi} from "@/api/summarise";

export async function getItemById(id: number | string) {
  const [item, error] = await SummariseApi.getItemById(id);
  if (error) throw new Error(error.message);
  return item;
}

export async function getAllItems() {
  const [items, error] = await SummariseApi.getAllItems();
  if (error) throw new Error(error.message);
  return items;
}


export async function getLastItem() {
  const [item, error] = await SummariseApi.getLastItem();
  if (error) throw new Error(error.message);
  return item;
}
