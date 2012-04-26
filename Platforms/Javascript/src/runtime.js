/* Copyright 2012 Ramil Farkhshatov

# The License
 
	The user is free to produce commercial applications with the software, to
distribute these applications in source or binary form, and to charge monies
for them as he sees fit and in concordance with the laws of the land subject
to the following license.
 
1. The license applies to all the software and all derived software and must
   appear on such.

2. It is illegal to distribute the software without this license attached to
	 it and use of the software implies agreement with the license as such. It
	 is illegal for anyone who is not the copyright holder to tamper with or
	 change the license.

3. Neither the names of Lambda Associates or the copyright holder may be used
	 to endorse or promote products built using the software without specific
	 prior written permission from the copyright holder.

4. That possession of this license does not confer on the copyright holder any
	 special contractual obligation towards the user. That in no event shall the
	 copyright holder be liable for any direct, indirect, incidental, special,
	 exemplary or consequential damages (including but not limited to
	 procurement of substitute goods or services, loss of use, data, or profits;
	 or business interruption), however caused and on any theory of liability,
	 whether in contract, strict liability or tort (including negligence)
	 arising in any way out of the use of the software, even if advised of the
	 possibility of such damage.

5. It is permitted for the user to change the software, for the purpose of
	 improving performance, correcting an error, or porting to a new platform,
	 and distribute the modified version of Shen (hereafter the modified
	 version) provided the resulting program conforms in all respects to the
	 Shen standard and is issued under that title. The user must make it clear
	 with his distribution that he/she is the author of the changes and what
	 these changes are and why. 
	 
6. Derived versions of this software in whatever form are subject to the same
	 restrictions. In particular it is not permitted to make derived copies of
	 this software which do not conform to the Shen standard or appear under a
	 different title.

7. It is permitted to distribute versions of Shen which incorporate libraries,
	 graphics or other facilities which are not part of the Shen standard.

For an explication of this license see
http://www.lambdassociates.org/News/june11/license.htm which explains this
license in full.
*/

Shen_tco_obj = function(fn) {this.fn = fn}

shen_fail_obj = new Object
shen_globals = []

shen_counter_type = 0
shen_type_symbol = --shen_counter_type
shen_type_cons = --shen_counter_type
shen_type_stream_in = --shen_counter_type
shen_type_stream_out = --shen_counter_type
shen_type_stream_inout = --shen_counter_type
shen_type_error = --shen_counter_type

shen_true = true
shen_false = false

function shen_tail_call(fn, arg, printret) {
  if (typeof(fn) != "function")
    fn = shen_get_fn_js(fn)
  var ret = fn(arg)
  while (ret instanceof Shen_tco_obj)
    ret = ret.fn()
  if (printret != undefined)
    dbg_output(printret + " => ~A", ret)
  return ret
}

function shen_error(s) {
  if (is_true_js(shen_globals['shen_$asterisk$show_error_js$asterisk$']))
    puts_js("# err: " + s + "\n")
  throw new Error(s);
  return shen_fail_obj
}

function shen_error_to_string (s) {
  var stack = s.stack;
  return "" + s + " " + stack;
}

function shen_get_time(x) {
  return (new Date()).getTime()
}

shen_simple_error = shen_error

shen_log_eq_js = false

function trap_error_js(fn, handler) {
  try {
    return fn()
  } catch (e) {
    return handler(e)
  }
}

function shen_equal_boolean_js(b, x) {
  return ((x instanceof Array)
          && x[0] == shen_type_symbol
          && ((x[1] == "true" && b === true)
              || (x[1] == "false" && b === false)))
}

function shen_equal_function_js(f, x) {
  return ((f.name.length > 0)
           && (x instanceof Array)
           && x[0] == shen_type_symbol
           && x[1] == f.name)
}

function shen_equal$question$_js(x, y) {
  var tx = typeof(x)
  var ty = typeof(y)
  if (tx != ty)
    return ((tx == "boolean" && shen_equal_boolean_js(x, y))
            || (ty == "boolean" && shen_equal_boolean_js(y, x))
            || (tx == "function" && shen_equal_function_js(x, y))
            || (ty == "function" && shen_equal_function_js(y, x)))
  switch (tx) {
  case "number":
  case "boolean":
  case "function":
  case "string":
    return x == y;

  case "object":
    if (((x instanceof Array) ^ (y instanceof Array))
        || (x.length != y.length))
      return false;
    if (x.length == 0)
      return true;
    if (x == shen_fail_obj && y == shen_fail_obj)
      return true;
    if (x[0] != y[0])
      return false;
    switch (x[0]) {
    case shen_type_symbol: return x[1] == y[1];
    case shen_type_cons:
      var r = shen_tail_call(function() {
        return shen_equal$question$_js(x[1], y[1])
      })
      if (!r)
        return false
      return new Shen_tco_obj(function () {
        return shen_equal$question$_js(x[2], y[2]);
      });
    case shen_type_stream_out:
    case shen_type_stream_in: return x[1] == y[1] && x[2] == y[2];
    default:
      for (var i = 1; i < x.length; ++i) {
        var r = shen_tail_call(function() {
          return shen_equal$question$_js(x[i], y[i])
        })
        if (!r)
          return false;
      }
      return true;
    }
    break;
  default: return false;
  }
}

function shen_get_fn_js(x) {
  if (typeof(x) == "function")
    return x
  if ((x instanceof Array) && x[0] == shen_type_symbol) {
    try {
      return eval(x[1])
    } catch (e) {
      try {
      return eval("shen_" + x[1])
      } catch (e) {
        shen_error("Cannot find (|shen_)'" + x[1] + "'")
      }
    }
    return
  }
  if (x instanceof Shen_tco_obj)
    return x.fn

  throw new Error("function " + str_shen_from_js_js(x[1]) + " not found")
}

function shen_empty$question$_js(x) {
  return ((x instanceof Array) && ! x.length)
}

function shen_is_type_js(x, type) {
  if (type == shen_type_symbol && (x === true || x === false))
    return true
  return ((x instanceof Array) && x[0] == type)
}

function shen_boolean$question$_js(x) {
  return (typeof(x) == "boolean") || (shen_is_type_js(x, shen_type_symbol)
                                      && (x[1] == "true" || x[1] == "false"))
}

function shen_vector$question$_js(x) {
  return ((x instanceof Array) && x[0] > 0)
}

function shen_absvector$question$_js(x) {
  return ((x instanceof Array) && x.length > 0
          && ((typeof(x[0]) != "number")
              || x[0] >= 0 || x[0] <= shen_counter_type))
}

function shen_absvector_js(n) {
  var ret = new Array(n)
  for (var i = 0; i < n; ++i)
    ret[i] = shen_fail_obj
  return ret
}

function dbg_princ(s, x) {
  dbg_print(" " + s + x)
  return x
}

function dbg_print(s) {
  if (is_true_js(shen_globals['shen_$asterisk$show_error_js$asterisk$']))
    puts_js(s + "\n")
}

function is_true_js(x) {
  return x != false || ((x instanceof Array)
                        && (x[0] == shen_type_symbol)
                        && (x[1] != "false"))
}

function shen_absvector_ref_js(x, i) {
  if (x.length <= i || i < 0)
    shen_error("out of range")
  return x[i]
}

function shen_absvector_set_js(x, i, v) {
  if (x.length <= i)
    shen_error("out of range")
  x[i] = v
  return x
}

function shen_value_js(s) {
  var x = shen_globals[s[1]]
  if (x == undefined)
    shen_error("The variable " + s + " is unbound.")
  else
    return x
}

function shen_vector_js(n) {
  var r = new Array(n + 1)
  r[0] = n
  for (var i = 1; i <= n; ++i)
    r[i] = shen_fail_obj
  return r
}

function shen_esc_js(x) {
  var ret = ""
  for (var i = 0; i < x.length; ++i)
    switch (x[i]) {
      case '"': ret += '\\"'; break;
      default: ret += x[i]; break
    }
  return ret
}

function shen_str_starts_with(s, start) {
  var len = start.length
  if (s.length < len)
    return false
  return (s.substring(0, len) == start)
}

shen_sym_map = []
js_sym_map = []
shen_word_map = []
js_word_map = []

function shen_register_sym_map(js, shen) {
  js_sym_map[shen] = js
  shen_sym_map[js] = shen
}

function shen_register_word_map(js, shen) {
  js_word_map[shen] = js
  shen_word_map[js] = shen
}

shen_register_sym_map("_", "-")
shen_register_sym_map("$_", "_")
shen_register_sym_map("$$", "$")
shen_register_sym_map("$quote$", "'")
shen_register_sym_map("$bquote$", "`")
shen_register_sym_map("$slash$", "/")
shen_register_sym_map("$asterisk$", "*")
shen_register_sym_map("$plus$", "+")
shen_register_sym_map("$percent$", "%")
shen_register_sym_map("$eq$", "=")
shen_register_sym_map("$question$", "?")
shen_register_sym_map("$excl$", "!")
shen_register_sym_map("$gt$", ">")
shen_register_sym_map("$lt$", "<")
shen_register_sym_map("$dot$", ".")
shen_register_sym_map("$bar$", "|")
shen_register_sym_map("$sharp$", "#")
shen_register_sym_map("$tilde$", "~")
shen_register_sym_map("$colon$", ":")
shen_register_sym_map("$sc$", ";")
shen_register_sym_map("$amp$", "&")
shen_register_sym_map("$at$", "@")
shen_register_sym_map("$cbraceopen$", "{")
shen_register_sym_map("$cbraceclose$", "}")

shen_register_word_map("shen_return", "return")
shen_register_word_map("shen_new", "new")
shen_register_word_map("shen_delete", "delete")
shen_register_word_map("shen_function", "function")
shen_register_word_map("shen_while", "while")
shen_register_word_map("shen_for", "for")
shen_register_word_map("shen_var", "var")
shen_register_word_map("shen_if", "if")
shen_register_word_map("shen_do", "do")
shen_register_word_map("shen_in", "in")
shen_register_word_map("shen_super", "super")

function str_map_js(word_tbl, sym_tbl, s) {
  var ret = ""
  var replaced = false
  for (k in word_tbl)
    if (k == s)
      return word_tbl[k];
  while (s != "") {
   replaced = false
    for (k in sym_tbl)
      if (shen_str_starts_with(s, k)) {
        ret += sym_tbl[k]
        s = s.substring(k.length, s.length)
        replaced = true
        break
      }
    if (!replaced) {
      ret += s[0]
      s = s.substring(1, s.length)
    }
  }
  return ret
}

function str_shen_from_js_js(s) {
  return str_map_js(shen_word_map, shen_sym_map, s)
}

function str_js_from_shen_js(s) {
  return str_map_js(js_word_map, js_sym_map, s)
}

function shen_str_js(x) {
  var err = " is not an atom in Shen; str cannot print it to a string."
  switch (typeof(x)) {
    case "string": return "\"" + shen_esc_js(x) + "\""
    case "number":
    case "boolean": return "" + x
    case "function":
      if (x.name.length > 0)
        return str_shen_from_js_js(x.name)
      return "#<function>"
    case "object":
      if (x == shen_fail_obj)
        return "fail!"
      if (x instanceof Array) {
        if (x.length <= 0) {
          shen_error("[]" + err)
          return shen_fail_obj
        }
        switch (x[0]) {
          case shen_type_symbol: return str_shen_from_js_js(x[1]);
        }
      }
  }
  shen_error(x + err)
  return shen_fail_obj
}

function shen_intern_js(s) {
  switch (s) {
  case "true": return true
  case "false": return false
  default: return [shen_type_symbol, str_js_from_shen_js(s)]
  }
}

function shen_tlstr_js(x) {
  if (x == "")
    return [shen_type_symbol, "shen_eos"]
  return x.substring(1, x.length)
}

function shen_n_$gt$string_js(x) {
  return String.fromCharCode(x)
}

function shen_string_$gt$n_js(x) {
	return x.charCodeAt(0)
}

function eval_in_global_js(x) {
  try {
    var g = window;
  } catch (e) {
    var g = this;
  }
  if (g.execScript) // eval in global scope for IE
    return g.execScript(x);
  else // other browsers
    return eval.call(null, x);
}

function shen_eval_without_macros(x) {
  var log = false

  if (is_true_js(shen_globals['shen_$asterisk$show_eval_js$asterisk$']))
    log = true
  if (log) {
    puts_js("# eval_without_macros[Shen]: " + "\n")
    puts_js(shen_tail_call(shen_tail_call(shen_intmake_string, "~R~%"),
                           [shen_tuple, x, []]))
  }
  try {
    shen_out
  } catch(e) {
    shen_out = shen_shen_out
  }
  var kl = shen_tail_call(shen_tail_call(js_fix_eval, shen_out), x)
  if (log) {
    puts_js("# eval_without_macros[KL]: " + "\n")
    puts_js(shen_tail_call(shen_tail_call(shen_intmake_string, "~R~%"),
                           [shen_tuple, kl, []]))
  }
  var js = shen_tail_call(js_from_kl, kl)
  if (log)
    puts_js("eval_without_macros[JS]:\n" + js + "\n\n")

  if (shen_is_type_js(kl, shen_type_cons) && kl[0][1] == "defun") {
    eval(js)
    //var ret = shen_get_fn_js(kl[2][1])
    var ret = kl[2][1]
  } else
    var ret = eval_in_global_js(js)
  if (log)
    puts_js("eval_without_macros => " + ret + "\n")
  if (ret == undefined)
    shen_error("evaluated '" + js + "' to undefined")
  return ret
}

shen_globals[str_js_from_shen_js("*language*")] = "Javascript"
shen_globals[str_js_from_shen_js("*implementation*")] = "cli"
shen_globals[str_js_from_shen_js("*port*")] = "0.2"
shen_globals[str_js_from_shen_js("*porters*")] = "Ramil Farkhshatov"
shen_globals[str_js_from_shen_js("js-skip-internals")] = true

shen_globals[str_js_from_shen_js("shen-*show-error-js*")] = false
shen_globals[str_js_from_shen_js("shen-*show-eval-js*")] = false
