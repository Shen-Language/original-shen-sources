dir = ""
shen_src = ["translator.js",
					  "core.js",
						"sys.js",
						"sequent.js",
						"yacc.js",
						"writer.js",
						"reader.js",
						"prolog.js",
						"track.js",
						"declarations.js",
						"load.js",
						"macros.js",
						"types.js",
						"t-star.js",
						"toplevel.js"]

load(dir + "runtime.js")
load(dir + "runtime-primitives.js")
load(dir + "io.js")

for (i = 0; i < shen_src.length; ++i) {
	var f = dir + "js/" + shen_src[i]
	print("# loading " + f)
	load(f)
}

shen_shen()
