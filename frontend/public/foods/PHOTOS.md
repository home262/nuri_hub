# NuriHub photos: file names

The files listed below are bundled locally. Existing catalog entries use their mapped photo
automatically. If a file is missing, the card keeps working: foods use a named local illustration,
and meals use their actual ingredient photos or named local illustrations. The app never
substitutes a different food's photo.
Refresh the browser after adding files (Ctrl+F5 if the old image is cached).

New photos may be **.webp** or **.jpg**. Unmapped food photos are discovered as slugged WebP
files; JPG files need an explicit entry in `foodPhotos` in `frontend/src/App.tsx`. Cards crop
photos to a wide rectangle.

## 1. Photos of the finished meals  ->  `frontend/public/foods/meals/`

These must show the **prepared dish**, not the raw ingredients.

| Meal | File name |
|---|---|
| Banana oat bowl | `banana-oat-bowl.webp` |
| Lentil and rice bowl | `lentil-and-rice-bowl.webp` |
| Egg and tomato toast | `egg-and-tomato-toast.webp` |
| Chicken quinoa bowl | `chicken-quinoa-bowl.webp` |
| Tuna avocado rice bowl | `tuna-avocado-rice-bowl.webp` |
| Lentil spinach rice | `lentil-spinach-rice.webp` |
| Tofu broccoli rice | `tofu-broccoli-rice.webp` |
| Cottage cheese blueberry oats | `cottage-cheese-blueberry-oats.webp` |
| Black bean sweet potato plate | `black-bean-sweet-potato-plate.webp` |
| Chickpea broccoli rice | `chickpea-broccoli-rice.webp` |

## 2. Locally bundled single-food photos  ->  `frontend/public/foods/photos/`

These 14 catalog foods now have distinct local photographs and exact-name mappings. They work
offline; the named illustration is used only if a local image fails to load. Do not assign one
food's image to another catalog entry.

| Food | File | Photo credit and license |
|---|---|---|
| Chickpeas, cooked | `chickpeas-cooked.jpg` | [GetSelfSufficient, Slow Cooked Chickpeas](https://www.flickr.com/photos/59269793@N08/5472936303), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Black beans, cooked | `black-beans-cooked.jpg` | [Paul Goyette, Black beans](https://commons.wikimedia.org/wiki/File:Black_beans.jpg), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| Avocado | `avocado.jpg` | [Krzysztof Puszczyński, Avocado Fruit](https://stocksnap.io/photo/avocado-fruit-GM3FAABVJ8), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Carrot | `carrot.jpg` | [Irina Blok, Carrots Vegetables](https://stocksnap.io/photo/carrots-vegetables-RKHZEX3629), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) |
| Spinach | `spinach.jpg` | [Krish Dulal, Spinach](https://commons.wikimedia.org/wiki/File:Spinach.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Tofu, firm | `tofu-firm.jpg` | [AsianLifestyleDesign, firm tofu](https://www.flickr.com/photos/47696637@N03/6893716262), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| Quinoa, cooked | `quinoa-cooked.jpg` | [ProjectManhattan, Quinoa 2](https://commons.wikimedia.org/wiki/File:Quinoa_2.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| Sweet potato, baked | `sweet-potato-baked.jpg` | [wlayton, Roasted Sweet Potatoes](https://www.flickr.com/photos/34917178@N08/5119552058), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| Blueberries | `blueberries.jpg` | [Nikowsk, Blueberries bowl](https://commons.wikimedia.org/wiki/File:Blueberries_bowl.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| Tuna, canned in water | `tuna-canned-in-water.jpg` | [theimpulsivebuy, Wild Albacore Tuna in Water](https://www.flickr.com/photos/27410581@N07/31464259166), [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| Cottage cheese, 2% | `cottage-cheese-2.jpg` | [BOMBMAN, Cottage Cheese](https://www.flickr.com/photos/99622129@N00/5987456784), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Olive oil | `olive-oil.jpg` | [DeSegura89, Olive Oil](https://www.flickr.com/photos/77568040@N08/8483070413), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Cucumber | `cucumber.jpg` | [Jim, the Photographer, Cucumber](https://www.flickr.com/photos/72744295@N00/4791340889), [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| Brown rice, cooked | `brown-rice-cooked.jpg` | [Ceeseven, Bowl of Cooked Brown Rice](https://commons.wikimedia.org/wiki/File:Bowl_of_Cooked_Brown_Rice.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

**Any other food** in your database works the same way: the file name is the food name in lowercase,
with every run of spaces or punctuation turned into a single `-`
(`"Whole grain pasta"` -> `whole-grain-pasta.webp`). The original 16 WebP photos remain unchanged.

## Where to get photos you may use

- Your own photos (best for a university project: no licence questions).
- Free-licence sites such as Unsplash, Pexels or Pixabay. Read each photo's licence, and keep a
  note of the photographer and link in case your course asks for credits.
- Do not copy images from recipe sites or search results without permission.
- Convert to WebP with a free tool such as Squoosh (squoosh.app) or ImageMagick:
  `magick input.jpg -resize 800x600^ -gravity center -extent 800x600 -quality 80 output.webp`
