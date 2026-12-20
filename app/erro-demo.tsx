import {useState} from "react"
export function ErroDemo({a}:{a:boolean}) {
  if (a) {
    useState(1)
  }
  return null
}
