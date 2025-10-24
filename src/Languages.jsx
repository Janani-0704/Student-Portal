// import { useState } from 'react'
import bg1 from './assets/bg1.avif'

import python from './assets/logos/python.png'
import php from './assets/logos/php.png'
import jscript from './assets/logos/js.png'
import tailwind from './assets/logos/tailwind.png'
import c from './assets/logos/c.webp'
import cplus from './assets/logos/c++.png'
import css from './assets/logos/css.png'
import flutter from './assets/logos/flutter.png'
import go from './assets/logos/go.png'
import java from './assets/logos/java.png'
import kotlin from './assets/logos/kotlin.png'
import sql from './assets/logos/sql.png'
import swift from './assets/logos/swift.jpeg'
import ts from './assets/logos/ts.png'
import csharp from './assets/logos/csharp.jpeg'

    
    function Languages() {
  return (
    <div className="bg-green-400/20 w-full min-h-screen flex flex-col items-center py-10 px-4">
      <span className="font-bold text-3xl text-black font-serif mb-10 text-center">Popular Developing Languages</span>

      <div className="flex flex-wrap justify-center gap-6 w-full max-w-[1440px]">
        <LanguageCard title="Python" img={python}
          description="Python is a high-level, interpreted programming language known for its readability and simplicity. It's widely used in web development, data science, and automation."
          year="1991"/>

        <LanguageCard title="PHP" img={php}
          description="PHP is a server-side scripting language designed for web development. It's embedded into HTML and used to build dynamic websites."
          year="1995"/>

        <LanguageCard title="JavaScript" img={jscript}
          description="JavaScript is a versatile scripting language primarily used to create interactive effects within web browsers. It runs on the client-side."
          year="1995" />

        <LanguageCard title="Java" img={java}
          description="Java is a class-based, object-oriented language used in web, mobile, and enterprise applications."
          year="1995"/>

        <LanguageCard title="Tailwind CSS" img={tailwind}
          description="Tailwind is a utility-first CSS framework for rapidly building custom designs directly in your markup."
          year="2017"/>

        <LanguageCard title="C# (C-Sharp)" img={csharp}
          description="C# is a modern, object-oriented language by Microsoft, used in Windows apps and Unity game development."
          year="2000"/>

        <LanguageCard title="C" img={c}
          description="C is a foundational, general-purpose language known for low-level memory access and speed."
          year="1972"/>

        <LanguageCard title="C++" img={cplus}
          description="C++ extends C with object-oriented features. Widely used in infrastructure and game development."
          year="1985"/>

        <LanguageCard title="CSS" img={css}
          description="CSS is used to style HTML elements and control layout and appearance across the web."
          year="1996"/>

        <LanguageCard title="Flutter" img={flutter}
          description="Flutter is Google's UI toolkit for building compiled mobile, web, and desktop apps from one codebase."
          year="2017"/>

        <LanguageCard title="Go (Golang)" img={go}
          description="Go is a compiled language by Google, known for its simplicity, performance, and concurrency support."
          year="2009"/>

        <LanguageCard title="Kotlin" img={kotlin}
          description="Kotlin is a modern language that runs on the JVM, widely used in Android development."
          year="2011"/>

        <LanguageCard title="SQL" img={sql}
          description="SQL is a standard language for managing relational databases in data-driven applications."
          year="1974"/>

        <LanguageCard title="Swift" img={swift}
          description="Swift is a powerful and intuitive language for iOS, macOS, and other Apple ecosystems."
          year="2014"/>

        <LanguageCard title="TypeScript" img={ts}
          description="TypeScript is a superset of JavaScript that adds static typing for better error detection."
          year="2012"/>
      </div>
    </div>
  );
}

// Reusable card component
function LanguageCard({ title, img, description, year, bgColor = "bg-white" }) {
  return (
    <div className={`p-4 rounded-lg shadow ${bgColor} w-full sm:w-[47%] lg:w-[22%]`}>
      <h2 className="text-xl font-bold flex gap-3 items-center mb-4">
        <img src={img} alt={title} className="h-12" />
        {title}
      </h2>
      <p className="text-sm leading-relaxed">
        {description} <br />🗓️ Developed in {year}.
      </p>
    </div>
  );
}

export default Languages;
