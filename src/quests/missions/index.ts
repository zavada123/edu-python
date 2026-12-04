import type { Mission } from "../types.ts"
import { cafe } from "./cafe.ts"
import { calculator } from "./calculator.ts"
import { calculatorPro } from "./calculator-pro.ts"
import { dataLibrary } from "./data-library.ts"
import { gameStudio } from "./game-studio.ts"
import { spaceStation } from "./space-station.ts"
import { stationSecrets } from "./station-secrets.ts"
import { turtleArtist } from "./turtle-artist.ts"
import { weatherStation } from "./weather-station.ts"

export { cafe, calculator, calculatorPro, dataLibrary, gameStudio, spaceStation, stationSecrets, turtleArtist, weatherStation }

/**
 * The course: all missions in the order that is best to learn Python. A mission uses only what the lessons of the
 * missions before it explained. The teacher picks chapters for a school topic by `Chapter.fits`.
 */
export const missions: readonly Mission[] = [spaceStation, turtleArtist, stationSecrets, gameStudio, calculator, calculatorPro, cafe, dataLibrary, weatherStation]
