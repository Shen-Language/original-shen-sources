(load "package.shen")
(factorise +)
(load "macros.shen")
(factorise -)
(map (fn load) ["interface.shen" "tk-input.shen" "widgets.shen"])
                