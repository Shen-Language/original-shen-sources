/*
Copyright 2012 Ramil Farkhshatov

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


//## FILE runtime.js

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


//## FILE runtime-primitives.js

shen_hd = (function lambda3994(X) {return (X == undefined) ? lambda3994 : new Shen_tco_obj(function() {return X[1];});});

shen_tl = (function lambda3995(X) {return (X == undefined) ? lambda3995 : new Shen_tco_obj(function() {return X[2];});});

shen_not = (function lambda3996(X) {return (X == undefined) ? lambda3996 : new Shen_tco_obj(function() {return (!X);});});

shen_thaw = (function lambda3997(X) {return (X == undefined) ? lambda3997 : new Shen_tco_obj(function() {return (X)();});});

shen_string$question$ = (function lambda3998(X) {return (X == undefined) ? lambda3998 : new Shen_tco_obj(function() {return (typeof(X) == 'string');});});

shen_number$question$ = (function lambda3999(X) {return (X == undefined) ? lambda3999 : new Shen_tco_obj(function() {return (typeof(X) == 'number');});});

shen_symbol$question$ = (function lambda4000(X) {return (X == undefined) ? lambda4000 : new Shen_tco_obj(function() {return shen_is_type_js(X, shen_type_symbol);});});

shen_cons$question$ = (function lambda4001(X) {return (X == undefined) ? lambda4001 : new Shen_tco_obj(function() {return shen_is_type_js(X, shen_type_cons);});});

shen_vector$question$ = (function lambda4002(X) {return (X == undefined) ? lambda4002 : new Shen_tco_obj(function() {return shen_vector$question$_js(X);});});

shen_absvector$question$ = (function lambda4003(X) {return (X == undefined) ? lambda4003 : new Shen_tco_obj(function() {return shen_absvector$question$_js(X);});});

shen_value = (function lambda4004(X) {return (X == undefined) ? lambda4004 : new Shen_tco_obj(function() {return shen_tail_call(shen_value_js, X);});});

shen_intern = (function lambda4005(X) {return (X == undefined) ? lambda4005 : new Shen_tco_obj(function() {return shen_intern_js(X);});});

shen_vector = (function lambda4006(X) {return (X == undefined) ? lambda4006 : new Shen_tco_obj(function() {return shen_tail_call(shen_vector_js, X);});});

shen_read_byte = (function lambda4007(X) {return (X == undefined) ? lambda4007 : new Shen_tco_obj(function() {return shen_read_byte_js(X);});});

shen_close = (function lambda4008(X) {return (X == undefined) ? lambda4008 : new Shen_tco_obj(function() {return shen_tail_call(shen_close_js, X);});});

shen_absvector = (function lambda4009(X) {return (X == undefined) ? lambda4009 : new Shen_tco_obj(function() {return shen_tail_call(shen_absvector_js, X);});});

shen_str = (function lambda4010(X) {return (X == undefined) ? lambda4010 : new Shen_tco_obj(function() {return shen_tail_call(shen_str_js, X);});});

shen_tlstr = (function lambda4011(X) {return (X == undefined) ? lambda4011 : new Shen_tco_obj(function() {return shen_tail_call(shen_tlstr_js, X);});});

shen_n_$gt$string = (function lambda4012(X) {return (X == undefined) ? lambda4012 : new Shen_tco_obj(function() {return shen_tail_call(shen_n_$gt$string_js, X);});});

shen_empty$question$ = (function lambda4013(X) {return (X == undefined) ? lambda4013 : new Shen_tco_obj(function() {return shen_tail_call(shen_empty$question$_js, X);});});

shen_$plus$ = (function lambda4015(X) {return (X == undefined) ? lambda4015 : new Shen_tco_obj(function() {return (function lambda4014(Y) {return (Y == undefined) ? lambda4014 : new Shen_tco_obj(function() {return (X + Y);});});});});

shen__ = (function lambda4017(X) {return (X == undefined) ? lambda4017 : new Shen_tco_obj(function() {return (function lambda4016(Y) {return (Y == undefined) ? lambda4016 : new Shen_tco_obj(function() {return (X - Y);});});});});

shen_$asterisk$ = (function lambda4019(X) {return (X == undefined) ? lambda4019 : new Shen_tco_obj(function() {return (function lambda4018(Y) {return (Y == undefined) ? lambda4018 : new Shen_tco_obj(function() {return (X * Y);});});});});

shen_$slash$ = (function lambda4021(X) {return (X == undefined) ? lambda4021 : new Shen_tco_obj(function() {return (function lambda4020(Y) {return (Y == undefined) ? lambda4020 : new Shen_tco_obj(function() {return (X / Y);});});});});

shen_and = (function lambda4023(X) {return (X == undefined) ? lambda4023 : new Shen_tco_obj(function() {return (function lambda4022(Y) {return (Y == undefined) ? lambda4022 : new Shen_tco_obj(function() {return (X && Y);});});});});

shen_or = (function lambda4025(X) {return (X == undefined) ? lambda4025 : new Shen_tco_obj(function() {return (function lambda4024(Y) {return (Y == undefined) ? lambda4024 : new Shen_tco_obj(function() {return (X || Y);});});});});

shen_$eq$ = (function lambda4027(X) {return (X == undefined) ? lambda4027 : new Shen_tco_obj(function() {return (function lambda4026(Y) {return (Y == undefined) ? lambda4026 : new Shen_tco_obj(function() {return shen_equal$question$_js(X, Y);});});});});

shen_$gt$ = (function lambda4029(X) {return (X == undefined) ? lambda4029 : new Shen_tco_obj(function() {return (function lambda4028(Y) {return (Y == undefined) ? lambda4028 : new Shen_tco_obj(function() {return (X > Y);});});});});

shen_$gt$$eq$ = (function lambda4031(X) {return (X == undefined) ? lambda4031 : new Shen_tco_obj(function() {return (function lambda4030(Y) {return (Y == undefined) ? lambda4030 : new Shen_tco_obj(function() {return (X >= Y);});});});});

shen_$lt$ = (function lambda4033(X) {return (X == undefined) ? lambda4033 : new Shen_tco_obj(function() {return (function lambda4032(Y) {return (Y == undefined) ? lambda4032 : new Shen_tco_obj(function() {return (X < Y);});});});});

shen_$lt$$eq$ = (function lambda4035(X) {return (X == undefined) ? lambda4035 : new Shen_tco_obj(function() {return (function lambda4034(Y) {return (Y == undefined) ? lambda4034 : new Shen_tco_obj(function() {return (X <= Y);});});});});

shen_cons = (function lambda4037(X) {return (X == undefined) ? lambda4037 : new Shen_tco_obj(function() {return (function lambda4036(Y) {return (Y == undefined) ? lambda4036 : new Shen_tco_obj(function() {return [shen_type_cons, X, Y];});});});});

shen_set = (function lambda4039(X) {return (X == undefined) ? lambda4039 : new Shen_tco_obj(function() {return (function lambda4038(Y) {return (Y == undefined) ? lambda4038 : new Shen_tco_obj(function() {return (shen_globals[X[1]] = Y);});});});});

shen_$lt$_address = (function lambda4041(X) {return (X == undefined) ? lambda4041 : new Shen_tco_obj(function() {return (function lambda4040(Y) {return (Y == undefined) ? lambda4040 : new Shen_tco_obj(function() {return shen_absvector_ref_js(X, Y);});});});});

shen_cn = (function lambda4043(X) {return (X == undefined) ? lambda4043 : new Shen_tco_obj(function() {return (function lambda4042(Y) {return (Y == undefined) ? lambda4042 : new Shen_tco_obj(function() {return (X + Y);});});});});

shen_pos = (function lambda4045(X) {return (X == undefined) ? lambda4045 : new Shen_tco_obj(function() {return (function lambda4044(Y) {return (Y == undefined) ? lambda4044 : new Shen_tco_obj(function() {return X[Y];});});});});

shen_$at$p = (function lambda4047(X) {return (X == undefined) ? lambda4047 : new Shen_tco_obj(function() {return (function lambda4046(Y) {return (Y == undefined) ? lambda4046 : new Shen_tco_obj(function() {return [shen_tuple, X, Y];});});});});

shen_address_$gt$ = (function lambda4052(X) {return (X == undefined) ? lambda4052 : new Shen_tco_obj(function() {return (function lambda4051(Y) {return (Y == undefined) ? lambda4051 : new Shen_tco_obj(function() {return (function lambda4050(Z) {return (Z == undefined) ? lambda4050 : new Shen_tco_obj(function() {return shen_absvector_set_js(X, Y, Z);});});});});});});

function shen_string_$gt$n(X) {
	if (X == undefined)
		return shen_string_$gt$n
	return new Shen_tco_obj(function() {return shen_string_$gt$n_js(X)})
}


//## FILE io.js

shen_globals[str_js_from_shen_js("*home-directory*")] = ""

/*
# Stream object structure

  stream_in -> [tag, get_byte()]
  stream_out -> [tag, put_byte()]
  stream_inout -> [tag, stream_in, stream_out]
*/

function shen_open_js(type, name, dir) {
  if (type[1] != "file")
    return shen_fail_obj
  var fn = shen_globals["$asterisk$home_directory$asterisk$"] + name
  if (dir[1] == "shen_in") {
    try {
      var s = read(fn)
    } catch(e) {
      shen_error(e)
      return shen_fail_obj
    }
    var stream = [shen_type_stream_in, null, function(){}]
    stream[1] = (function() {
      return shen_file_instream_get_js(stream, s, 0)
    })
    return stream
  } else if (dir[1] == "shen_out") {
    shen_error("Writing files is not supported in cli interpreter")
    return shen_fail_obj
  }
  shen_error("Unsupported open flags")
  return shen_fail_obj
}

function shen_open(X) {
  if (X == undefined) return lambda4055;
  return new Shen_tco_obj(function() {return (function lambda4054(Y) {return (Y == undefined) ? lambda4054 : new Shen_tco_obj(function() {return (function lambda4053(Z) {return (Z == undefined) ? lambda4053 : new Shen_tco_obj(function() {
    var ret = shen_open_js(X, Y, Z);
    return ret});});});});});
}

function shen_file_instream_get_js(stream, s, pos) {
  if (s.length <= pos) {
    stream[1] = (function() {return -1})
    return -1
  }
  stream[1] = (function() {
    return shen_file_instream_get_js(stream, s, pos + 1)
  })

  return s.charCodeAt(pos)
}

function shen_read_byte_js(stream) {
  switch (stream[0]) {
    case shen_type_stream_in: return stream[1]()
    case shen_type_stream_inout: return shen_read_byte_js(stream[1])
    default:
      shen_error("read-byte: Wrong stream type.")
      return -1;
  }
}

function shen_write_byte_js(byte, stream) {
  switch (stream[0]) {
    case shen_type_stream_out:
      stream[1](byte)
      break;
    case shen_type_stream_inout:
      shen_write_byte_js(byte, stream[2])
      break;
    default: shen_error("write-byte: Wrong stream type.")
  }
  return []
}

function shen_close_js(stream) {
  switch (stream[0]) {
    case shen_type_stream_in:
      stream[2]()
      stream[1] = (function() {return -1});
      break;
    case shen_type_stream_out:
      stream[2]()
      stream[1] = (function(_) {return []});
      break;
    case shen_type_stream_inout:
      shen_close_js(stream[1])
      shen_close_js(stream[2])
      break;
  }
  return []
}

try {
  puts_js = putstr;
} catch (e) {
  puts_js = write;
}

function shen_repl_write_byte_js(byte) {
  puts_js(String.fromCharCode(byte))
}

shen_write_byte = (function lambda4049(X) {return (X == undefined) ? lambda4049 : new Shen_tco_obj(function() {return (function lambda4048(Y) {return (Y == undefined) ? lambda4048 : new Shen_tco_obj(function() {return shen_write_byte_js(X, Y);});});});});

function shen_repl_read_byte_js(stream, s, pos) {
  if (s == null) {
    stream[1] = (function() {return -1})
    quit()
    return -1
  } else if (s.length <= pos) {
    stream[1] = (function() {
      return shen_repl_read_byte_js(stream, readline(), 0)
    })
    return shen_newline()
  } else {
    stream[1] = (function() {
      return shen_repl_read_byte_js(stream, s, pos + 1)
    })
  }
  return s.charCodeAt(pos)
}

function shen_open_repl_js()
{
  var fout = [shen_type_stream_out, null, null]
  fout[1] = (function(byte) {
    return shen_repl_write_byte_js(byte)
  })
  fout[2] = (function() {})
  shen_globals[str_js_from_shen_js("*stoutput*")] = fout

  var fin = [shen_type_stream_in, null, null]
  fin[1] = (function() {
    return shen_repl_read_byte_js(fin, readline(), 0)
  })
  fin[2] = (function() {quit()})

  var finout = [shen_type_stream_inout, fin, fout]
  shen_globals[str_js_from_shen_js("*stinput*")] = finout
}

shen_open_repl_js()

function shen_pr(s) {
  if (s == undefined)
    return shen_pr
  return new Shen_tco_obj(function() {
    return function shen_pr_1(stream) {
      if (stream == undefined)
        return shen_pr_1
      for (i = 0; i < s.length; ++i)
        shen_write_byte_js(s.charCodeAt(i), stream)
      return s
    }
  })
}


//## FILE js/translator.js

function js_str_js_from_shen$asterisk$(V876) {
  if (V876 == undefined) return js_str_js_from_shen$asterisk$;
  return (function lambda1306(V877) {return (V877 == undefined) ? lambda1306 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("", V876);})) ? V877 : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("-", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "_"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("_", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$_"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("$", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("'", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$quote$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("`", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$bquote$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("/", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$slash$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("*", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$asterisk$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("+", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$plus$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("%", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$percent$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("=", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$eq$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("?", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$question$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("!", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$excl$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(">", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$gt$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("<", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$lt$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(".", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$dot$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("|", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$bar$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("#", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$sharp$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("~", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$tilde$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(":", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$colon$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js(";", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$sc$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("@", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$at$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("&", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$amp$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("{", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$cbraceopen$"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876) && shen_tail_call(function() {return shen_equal$question$_js("}", V876[0]);}))) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + "$cbraceclose$"))) : ((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V876)) ? (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), shen_tail_call(shen_tlstr, V876))((V877 + V876[0]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_str_js_from_shen$asterisk$"]))))))))))))))))))))))))))));});});
}
js_str_js_from_shen$asterisk$;

function js_str_js_from_shen(V878) {
  if (V878 == undefined) return js_str_js_from_shen;
  return ((shen_tail_call(shen_tail_call(shen_element$question$, V878), [shen_type_cons, "return", [shen_type_cons, "new", [shen_type_cons, "delete", [shen_type_cons, "function", [shen_type_cons, "while", [shen_type_cons, "for", [shen_type_cons, "var", [shen_type_cons, "if", [shen_type_cons, "do", [shen_type_cons, "in", [shen_type_cons, "super", []]]]]]]]]]]])) ? ("shen_" + V878) : (shen_tail_call(shen_get_fn_js(js_str_js_from_shen$asterisk$), V878)("")));
}
js_str_js_from_shen;

function js_sym_js_from_shen(V879) {
  if (V879 == undefined) return js_sym_js_from_shen;
  return shen_intern_js(shen_tail_call(shen_get_fn_js(js_str_js_from_shen), shen_tail_call(shen_str, V879)));
}
js_sym_js_from_shen;

(shen_globals[[shen_type_symbol, "js_js_backslash"][1]] = shen_tail_call(shen_n_$gt$string, 92));

(shen_globals[[shen_type_symbol, "js_js_dquote"][1]] = shen_tail_call(shen_n_$gt$string, 34));

function js_esc_string(V880) {
  if (V880 == undefined) return js_esc_string;
  return (function lambda1307(V881) {return (V881 == undefined) ? lambda1307 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("", V880);})) ? V881 : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880) && (shen_tail_call(function() {return shen_equal$question$_js(V880[0], shen_tail_call(shen_value, [shen_type_symbol, "js_js_backslash"]));}) || shen_tail_call(function() {return shen_equal$question$_js(V880[0], shen_tail_call(shen_value, [shen_type_symbol, "js_js_dquote"]));})))) ? ((function(P) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A~A"), [shen_tuple, V881, [shen_tuple, P, [shen_tuple, V880[0], []]]])));});})(shen_tail_call(shen_value, [shen_type_symbol, "js_js_backslash"])))
 : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_string_$gt$n, V880[0]), 10);}))) ? (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))((V881 + "\\x0a"))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_string_$gt$n, V880[0]), 13);}))) ? (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))((V881 + "\\x0d"))) : ((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V880)) ? (shen_tail_call(shen_get_fn_js(js_esc_string), shen_tail_call(shen_tlstr, V880))((V881 + V880[0]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_esc_string"])))))));});});
}
js_esc_string;

(shen_globals[[shen_type_symbol, "js_js_int_funcs"][1]] = [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "X"], []], [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "string$question$"], [shen_type_cons, [shen_type_symbol, "number$question$"], [shen_type_cons, [shen_type_symbol, "symbol$question$"], [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_symbol, "vector$question$"], [shen_type_cons, [shen_type_symbol, "absvector$question$"], [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "intern"], [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "read_byte"], [shen_type_cons, [shen_type_symbol, "close"], [shen_type_cons, [shen_type_symbol, "absvector"], [shen_type_cons, [shen_type_symbol, "str"], [shen_type_cons, [shen_type_symbol, "tlstr"], [shen_type_cons, [shen_type_symbol, "n_$gt$string"], [shen_type_cons, [shen_type_symbol, "empty$question$"], []]]]]]]]]]]]]]]]]]]]]], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "Y"], []]], [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "$slash$"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "$gt$"], [shen_type_cons, [shen_type_symbol, "$gt$$eq$"], [shen_type_cons, [shen_type_symbol, "$lt$"], [shen_type_cons, [shen_type_symbol, "$lt$$eq$"], [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "$lt$_address"], [shen_type_cons, [shen_type_symbol, "cn"], [shen_type_cons, [shen_type_symbol, "pos"], [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "js_write_byte"], []]]]]]]]]]]]]]]]]]]], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "Y"], [shen_type_cons, [shen_type_symbol, "Z"], []]]], [shen_type_cons, [shen_type_symbol, "address_$gt$"], [shen_type_cons, [shen_type_symbol, "open"], []]]], []]]]);

(shen_globals[[shen_type_symbol, "shen_js_rename_sym"][1]] = [shen_type_cons, [shen_type_symbol, "load"], [shen_type_cons, [shen_type_symbol, "print"], [shen_type_cons, [shen_type_symbol, "eval"], [shen_type_cons, [shen_type_symbol, "read"], [shen_type_cons, [shen_type_symbol, "js_readline"], [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "js_write"], [shen_type_cons, [shen_type_symbol, "js_putstr"], []]]]]]]]]);

function js_js_int_func$asterisk$$question$(V886) {
  if (V886 == undefined) return js_js_int_func$asterisk$$question$;
  return (function lambda1308(V887) {return (V887 == undefined) ? lambda1308 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V887))) ? false : (((shen_is_type_js(V887, shen_type_cons) && shen_is_type_js(V887[1], shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_element$question$, V886), V887[1][2]) || shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_int_func$asterisk$$question$), V886), V887[2])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_int_func$asterisk$$question$"]))));});});
}
js_js_int_func$asterisk$$question$;

function js_js_int_func$question$(V888) {
  if (V888 == undefined) return js_js_int_func$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail"], V888);})) ? true : (shen_tail_call(shen_get_fn_js(js_js_int_func$asterisk$$question$), V888)(shen_tail_call(shen_value, [shen_type_symbol, "js_js_int_funcs"]))));
}
js_js_int_func$question$;

function js_cut_shen_prefix(V889) {
  if (V889 == undefined) return js_cut_shen_prefix;
  return (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V889) && (shen_tail_call(function() {return shen_equal$question$_js("s", V889[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, V889)) && (shen_tail_call(function() {return shen_equal$question$_js("h", shen_tail_call(shen_tlstr, V889)[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))) && (shen_tail_call(function() {return shen_equal$question$_js("e", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))) && (shen_tail_call(function() {return shen_equal$question$_js("n", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))) && shen_tail_call(function() {return shen_equal$question$_js("-", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))[0]);}))))))))))) ? (shen_tlstr(shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))))) : (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V889) && (shen_tail_call(function() {return shen_equal$question$_js("s", V889[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, V889)) && (shen_tail_call(function() {return shen_equal$question$_js("h", shen_tail_call(shen_tlstr, V889)[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))) && (shen_tail_call(function() {return shen_equal$question$_js("e", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))) && (shen_tail_call(function() {return shen_equal$question$_js("n", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))) && shen_tail_call(function() {return shen_equal$question$_js("_", shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889))))[0]);}))))))))))) ? (shen_tlstr(shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, shen_tail_call(shen_tlstr, V889)))))) : V889));
}
js_cut_shen_prefix;

(shen_globals[[shen_type_symbol, "shen_nonfunc_symbol"][1]] = [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_symbol, "cond"], [shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, [shen_type_symbol, "type"], [shen_type_cons, [shen_type_symbol, "lambda"], [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_symbol, "out"], [shen_type_cons, true, [shen_type_cons, false, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, [shen_type_symbol, "declare"], []]]]]]]]]]]]]]]]]);

function js_func_name(V895) {
  if (V895 == undefined) return js_func_name;
  return (function lambda1309(V896) {return (V896 == undefined) ? lambda1309 : new Shen_tco_obj(function() {return ((((!shen_tail_call(shen_tail_call(shen_element$question$, V895), V896)) && ((!shen_tail_call(shen_tail_call(shen_element$question$, V895), shen_tail_call(shen_value, [shen_type_symbol, "shen_nonfunc_symbol"]))) && (shen_tail_call(shen_tail_call(shen_element$question$, V895), shen_tail_call(shen_value, [shen_type_symbol, "shen_js_rename_sym"])) || (shen_tail_call(shen_get_fn_js(js_js_int_func$question$), V895) || (shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V895) || shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"]))))))) ? shen_intern_js(("shen_" + shen_tail_call(shen_get_fn_js(js_cut_shen_prefix), shen_tail_call(shen_get_fn_js(js_str_js_from_shen), shen_tail_call(shen_str, V895))))) : ((shen_is_type_js(V895, shen_type_symbol)) ? (shen_get_fn_js(js_sym_js_from_shen)(V895)) : V895));});});
}
js_func_name;

function js_esc_obj(V902) {
  if (V902 == undefined) return js_esc_obj;
  return (function lambda1310(V903) {return (V903 == undefined) ? lambda1310 : new Shen_tco_obj(function() {return (((typeof(V902) == 'string')) ? (shen_tail_call(shen_intmake_string, "\"~A\"")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_esc_string), V902), ""), []])) : ((shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V902)) ? (shen_tail_call(shen_get_fn_js(js_func_name), V902)(V903)) : V902));});});
}
js_esc_obj;

function js_str_join$asterisk$(V904) {
  if (V904 == undefined) return js_str_join$asterisk$;
  return (function lambda1312(V905) {return (V905 == undefined) ? lambda1312 : new Shen_tco_obj(function() {return (function lambda1311(V906) {return (V906 == undefined) ? lambda1311 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V904))) ? V906 : (((shen_is_type_js(V904, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("", V906);}))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join$asterisk$), V904[2]), V905)(V904[1])) : ((shen_is_type_js(V904, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join$asterisk$), V904[2]), V905)(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A~A"), [shen_tuple, V906, [shen_tuple, V905, [shen_tuple, V904[1], []]]]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_str_join$asterisk$"])))));});});});});
}
js_str_join$asterisk$;

function js_str_join(V907) {
  if (V907 == undefined) return js_str_join;
  return (function lambda1313(V908) {return (V908 == undefined) ? lambda1313 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join$asterisk$), V907), V908)(""));});});
}
js_str_join;

function js_arg_list(V909) {
  if (V909 == undefined) return js_arg_list;
  return (shen_tail_call(shen_get_fn_js(js_str_join), V909)(", "));
}
js_arg_list;

function js_tail_call_ret(V910) {
  if (V910 == undefined) return js_tail_call_ret;
  return (shen_tail_call(shen_intmake_string, "new Shen_tco_obj(function() {return ~A;})")([shen_tuple, V910, []]));
}
js_tail_call_ret;

function js_tail_call(V911) {
  if (V911 == undefined) return js_tail_call;
  return (shen_tail_call(shen_intmake_string, "shen_tail_call(function() {return ~A;})")([shen_tuple, V911, []]));
}
js_tail_call;

function js_emit_funcall(V912) {
  if (V912 == undefined) return js_emit_funcall;
  return (function lambda1315(V913) {return (V913 == undefined) ? lambda1315 : new Shen_tco_obj(function() {return (function lambda1314(V914) {return (V914 == undefined) ? lambda1314 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V914);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, V912, [shen_tuple, shen_tail_call(shen_get_fn_js(js_arg_list), V913), []]])) : ((shen_tail_call(function() {return shen_equal$question$_js(true, V914);})) ? (shen_get_fn_js(js_tail_call_ret)(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_funcall), V912), V913), false))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_funcall"]))));});});});});
}
js_emit_funcall;

function js_get_func_obj(V919) {
  if (V919 == undefined) return js_get_func_obj;
  return (function lambda1317(V920) {return (V920 == undefined) ? lambda1317 : new Shen_tco_obj(function() {return (function lambda1316(V921) {return (V921 == undefined) ? lambda1316 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V921);})) ? (shen_tail_call(shen_intmake_string, "shen_get_fn_js(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V919), V920), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js(false, V921);}) && shen_is_type_js(V919, shen_type_symbol))) ? (shen_tail_call(shen_get_fn_js(js_func_name), V919)(V920)) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V921);})) ? V919 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_get_func_obj"])))));});});});});
}
js_get_func_obj;

function js_unwind_funcall(V922) {
  if (V922 == undefined) return js_unwind_funcall;
  return (function lambda1321(V923) {return (V923 == undefined) ? lambda1321 : new Shen_tco_obj(function() {return (function lambda1320(V924) {return (V924 == undefined) ? lambda1320 : new Shen_tco_obj(function() {return (function lambda1319(V925) {return (V925 == undefined) ? lambda1319 : new Shen_tco_obj(function() {return (function lambda1318(V926) {return (V926 == undefined) ? lambda1318 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V925)) && shen_tail_call(function() {return shen_equal$question$_js(true, V926);}))) ? (shen_tail_call(shen_intmake_string, "~A()")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924), []])) : ((((shen_empty$question$_js(V925)) && shen_tail_call(function() {return shen_equal$question$_js(false, V926);}))) ? (shen_tail_call(shen_intmake_string, "shen_tail_call(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924), []])) : (((shen_is_type_js(V925, shen_type_cons) && ((shen_empty$question$_js(V925[2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V926);})))) ? (shen_tail_call(shen_intmake_string, "(~A(~A))")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924), [shen_tuple, V925[1], []]])) : (((shen_is_type_js(V925, shen_type_cons) && ((shen_empty$question$_js(V925[2])) && shen_tail_call(function() {return shen_equal$question$_js(false, V926);})))) ? ((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "shen_tail_call(~A, ~A)")([shen_tuple, F, [shen_tuple, V925[1], []]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924)))
 : ((shen_is_type_js(V925, shen_type_cons)) ? ((function(S) {return new Shen_tco_obj(function() {return ((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), shen_tail_call(shen_tail_call(shen_intmake_string, S), [shen_tuple, F, [shen_tuple, V925[1], []]])), V923), false), V925[2])(V926));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_get_func_obj), V922), V923), V924)))
;});})("shen_tail_call(~A, ~A)"))
 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_unwind_funcall"])))))));});});});});});});});});
}
js_unwind_funcall;

function js_tail_call_expr(V927) {
  if (V927 == undefined) return js_tail_call_expr;
  return (function lambda1322(V928) {return (V928 == undefined) ? lambda1322 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V927), V928)(false));});});
}
js_tail_call_expr;

function js_emit_let(V929) {
  if (V929 == undefined) return js_emit_let;
  return (function lambda1327(V930) {return (V930 == undefined) ? lambda1327 : new Shen_tco_obj(function() {return (function lambda1326(V931) {return (V931 == undefined) ? lambda1326 : new Shen_tco_obj(function() {return (function lambda1325(V932) {return (V932 == undefined) ? lambda1325 : new Shen_tco_obj(function() {return ((function(A) {return new Shen_tco_obj(function() {return ((function(B) {return new Shen_tco_obj(function() {return ((function(Fmt) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, Fmt)([shen_tuple, shen_tail_call(shen_get_fn_js(js_arg_list), A), [shen_tuple, shen_tail_call(shen_get_fn_js(js_tail_call_ret), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V929), V930), V932)), [shen_tuple, shen_tail_call(shen_get_fn_js(js_arg_list), B), []]]]));});})(((V932) ? "((function(~A) {return ~A;})(~A))~%" : "shen_tail_call((function(~A) {return ~A;}), ~A)~%")))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1324(X) {return (X == undefined) ? lambda1324 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_tail_call_expr), shen_tail_call(shen_tail, X))(V930));});})), V931)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1323(X) {return (X == undefined) ? lambda1323 : new Shen_tco_obj(function() {return (shen_get_fn_js(js_sym_js_from_shen)(shen_tail_call(shen_head, X)));});})), V931)))
;});});});});});});
}
js_emit_let;

function js_cond_case(V933) {
  if (V933 == undefined) return js_cond_case;
  return (function lambda1328(V934) {return (V934 == undefined) ? lambda1328 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_tail_call_expr), V933)(V934));});});
}
js_cond_case;

function js_emit_cond$asterisk$(V935) {
  if (V935 == undefined) return js_emit_cond$asterisk$;
  return (function lambda1330(V936) {return (V936 == undefined) ? lambda1330 : new Shen_tco_obj(function() {return (function lambda1329(V937) {return (V937 == undefined) ? lambda1329 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V935))) ? (shen_tail_call(shen_interror, "cond failure: no default branch")([])) : (((shen_is_type_js(V935, shen_type_cons) && (shen_is_type_js(V935[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V935[1][1]);}) && (shen_is_type_js(V935[1][2], shen_type_cons) && (shen_empty$question$_js(V935[1][2][2]))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V935[1][2][1]), V936)(V937)) : (((shen_is_type_js(V935, shen_type_cons) && (shen_is_type_js(V935[1], shen_type_cons) && (shen_is_type_js(V935[1][2], shen_type_cons) && (shen_empty$question$_js(V935[1][2][2])))))) ? (shen_tail_call(shen_intmake_string, "((~A) ? ~A : ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_cond_case), V935[1][1]), V936), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V935[1][2][1]), V936), V937), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond$asterisk$), V935[2]), V936), V937), []]]])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_cond$asterisk$"])))));});});});});
}
js_emit_cond$asterisk$;

function js_emit_cond(V938) {
  if (V938 == undefined) return js_emit_cond;
  return (function lambda1332(V939) {return (V939 == undefined) ? lambda1332 : new Shen_tco_obj(function() {return (function lambda1331(V940) {return (V940 == undefined) ? lambda1331 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond$asterisk$), V938), V939)(V940));});});});});
}
js_emit_cond;

function js_emit_lambda(V941) {
  if (V941 == undefined) return js_emit_lambda;
  return (function lambda1333(V942) {return (V942 == undefined) ? lambda1333 : new Shen_tco_obj(function() {return ((function(A) {return new Shen_tco_obj(function() {return ((function(N) {return new Shen_tco_obj(function() {return ((function(S) {return new Shen_tco_obj(function() {return ((function(R) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, S)([shen_tuple, N, [shen_tuple, A, [shen_tuple, A, [shen_tuple, N, [shen_tuple, R, []]]]]]));});})(shen_tail_call(shen_get_fn_js(js_tail_call_ret), V942)))
;});})("(function ~A(~A) {return (~A == undefined) ? ~A : ~A;})"))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "lambda"])))
;});})(shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), V941)))
;});});
}
js_emit_lambda;

function js_emit_trap_error(V943) {
  if (V943 == undefined) return js_emit_trap_error;
  return (function lambda1337(V944) {return (V944 == undefined) ? lambda1337 : new Shen_tco_obj(function() {return (function lambda1336(V945) {return (V945 == undefined) ? lambda1336 : new Shen_tco_obj(function() {return (function lambda1335(V946) {return (V946 == undefined) ? lambda1335 : new Shen_tco_obj(function() {return (function lambda1334(V947) {return (V947 == undefined) ? lambda1334 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V947);})) ? ((function(Evar) {return new Shen_tco_obj(function() {return ((function(S) {return new Shen_tco_obj(function() {return ((function(EX) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "trap_error_js(~A, ~A)")([shen_tuple, S, [shen_tuple, EX, []]]));});})(shen_tail_call(shen_tail_call(shen_intmake_string, "function(~A) {return ~A;}"), [shen_tuple, Evar, [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V945), [shen_type_cons, V944, V946]), false), []]])))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "function() {return ~A;}"), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V943), V946), false), []])))
;});})(shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), V944)))
 : ((shen_tail_call(function() {return shen_equal$question$_js(true, V947);})) ? (shen_get_fn_js(js_tail_call_ret)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_trap_error), V943), V944), V945), V946), false))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_trap_error"]))));});});});});});});});});
}
js_emit_trap_error;

function js_emit_func_ret(V948) {
  if (V948 == undefined) return js_emit_func_ret;
  return (function lambda1341(V949) {return (V949 == undefined) ? lambda1341 : new Shen_tco_obj(function() {return (function lambda1340(V950) {return (V950 == undefined) ? lambda1340 : new Shen_tco_obj(function() {return (function lambda1339(V951) {return (V951 == undefined) ? lambda1339 : new Shen_tco_obj(function() {return ((function(Args) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), V948), V950), false), Args)(V951));});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1338(V949) {return (V949 == undefined) ? lambda1338 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V949), V950)(false));});})), V949)))
;});});});});});});
}
js_emit_func_ret;

function js_emit_empty(V952) {
  if (V952 == undefined) return js_emit_empty;
  return (function lambda1342(V953) {return (V953 == undefined) ? lambda1342 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_func_ret), [shen_type_symbol, "shen_empty$question$_js"]), [shen_type_cons, V952, []]), V953)(true));});});
}
js_emit_empty;

function js_predicate_op(V1000) {
  if (V1000 == undefined) return js_predicate_op;
  return (function lambda1345(V1001) {return (V1001 == undefined) ? lambda1345 : new Shen_tco_obj(function() {return (function lambda1344(V1002) {return (V1002 == undefined) ? lambda1344 : new Shen_tco_obj(function() {return (function lambda1343(V1003) {return (V1003 == undefined) ? lambda1343 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "number$question$"], V1000);}) && (typeof(V1002) == 'number'))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string$question$"], V1000);}) && (typeof(V1002) == 'string'))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean$question$"], V1000);}) && shen_tail_call(function() {return shen_equal$question$_js(true, V1002);}))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean$question$"], V1000);}) && shen_tail_call(function() {return shen_equal$question$_js(false, V1002);}))) ? true : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_boolean$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "(typeof(~A) == 'string')")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "number$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "(typeof(~A) == 'number')")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "shen_is_type_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), [shen_tuple, "shen_type_symbol", []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "shen_is_type_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), [shen_tuple, "shen_type_cons", []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "tuple$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "shen_is_type_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), [shen_tuple, "shen_tuple", []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_vector$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []]])) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "empty$question$"], V1000);})) ? (shen_tail_call(shen_get_fn_js(js_emit_empty), V1001)(V1002)) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "absvector$question$"], V1000);})) ? (shen_tail_call(shen_intmake_string, "~A(~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_absvector$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1001), V1002), false), []]])) : shen_fail_obj)))))))))))));});});});});});});
}
js_predicate_op;

function js_math_op(V1028) {
  if (V1028 == undefined) return js_math_op;
  return (function lambda1348(V1029) {return (V1029 == undefined) ? lambda1348 : new Shen_tco_obj(function() {return (function lambda1347(V1030) {return (V1030 == undefined) ? lambda1347 : new Shen_tco_obj(function() {return (function lambda1346(V1031) {return (V1031 == undefined) ? lambda1346 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] + V1029[2][1]) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] - V1029[2][1]) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] * V1029[2][1]) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$"], V1028);}) && (shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && ((typeof(V1029[1]) == 'number') && (typeof(V1029[2][1]) == 'number'))))))) ? (V1029[1] / V1029[2][1]) : (((shen_is_type_js(V1029, shen_type_cons) && (shen_is_type_js(V1029[2], shen_type_cons) && ((shen_empty$question$_js(V1029[2][2])) && shen_tail_call(shen_tail_call(shen_element$question$, V1028), [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "$slash$"], []]]]]))))) ? (shen_tail_call(shen_intmake_string, "(~A ~A ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1029[1]), V1030), false), [shen_tuple, V1028, [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1029[2][1]), V1030), false), []]]])) : shen_fail_obj)))));});});});});});});
}
js_math_op;

function js_equality_op(V1054) {
  if (V1054 == undefined) return js_equality_op;
  return (function lambda1350(V1055) {return (V1055 == undefined) ? lambda1350 : new Shen_tco_obj(function() {return (function lambda1349(V1056) {return (V1056 == undefined) ? lambda1349 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && ((typeof(V1054[1]) == 'number') && (typeof(V1054[2][1]) == 'number')))))) ? shen_equal$question$_js(V1054[1], V1054[2][1]) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && ((typeof(V1054[1]) == 'string') && (typeof(V1054[2][1]) == 'string')))))) ? shen_equal$question$_js(V1054[1], V1054[2][1]) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && (shen_boolean$question$_js(V1054[1]) && shen_boolean$question$_js(V1054[2][1])))))) ? shen_equal$question$_js(V1054[1], V1054[2][1]) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][1])) && (shen_empty$question$_js(V1054[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_emit_empty), V1054[1])(V1055)) : (((shen_is_type_js(V1054, shen_type_cons) && ((shen_empty$question$_js(V1054[1])) && (shen_is_type_js(V1054[2], shen_type_cons) && (shen_empty$question$_js(V1054[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_emit_empty), V1054[2][1])(V1055)) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V1056);}))))) ? (shen_tail_call(shen_intmake_string, "~A(~A, ~A)")([shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), [shen_type_symbol, "shen_equal$question$_js"]), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1054[1]), V1055), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1054[2][1]), V1055), false), []]]])) : (((shen_is_type_js(V1054, shen_type_cons) && (shen_is_type_js(V1054[2], shen_type_cons) && ((shen_empty$question$_js(V1054[2][2])) && shen_tail_call(function() {return shen_equal$question$_js(false, V1056);}))))) ? (shen_get_fn_js(js_tail_call)(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_equality_op), V1054), V1055), true))) : shen_fail_obj)))))));});});});});
}
js_equality_op;

function js_order_op(V1074) {
  if (V1074 == undefined) return js_order_op;
  return (function lambda1353(V1075) {return (V1075 == undefined) ? lambda1353 : new Shen_tco_obj(function() {return (function lambda1352(V1076) {return (V1076 == undefined) ? lambda1352 : new Shen_tco_obj(function() {return (function lambda1351(V1077) {return (V1077 == undefined) ? lambda1351 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1075, shen_type_cons) && (shen_is_type_js(V1075[2], shen_type_cons) && ((shen_empty$question$_js(V1075[2][2])) && shen_tail_call(shen_tail_call(shen_element$question$, V1074), [shen_type_cons, [shen_type_symbol, "$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$"], [shen_type_cons, [shen_type_symbol, "$gt$$eq$"], [shen_type_cons, [shen_type_symbol, "$lt$$eq$"], []]]]]))))) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(~A ~A ~A)")([shen_tuple, X, [shen_tuple, V1074, [shen_tuple, Y, []]]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1075[2][1]), V1076), false)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1075[1]), V1076), false)))
 : shen_fail_obj);});});});});});});
}
js_order_op;

function js_logic_op(V1116) {
  if (V1116 == undefined) return js_logic_op;
  return (function lambda1356(V1117) {return (V1117 == undefined) ? lambda1356 : new Shen_tco_obj(function() {return (function lambda1355(V1118) {return (V1118 == undefined) ? lambda1355 : new Shen_tco_obj(function() {return (function lambda1354(V1119) {return (V1119 == undefined) ? lambda1354 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(false, V1117[1]);}) && (shen_empty$question$_js(V1117[2])))))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V1117[1]);}) && (shen_empty$question$_js(V1117[2])))))) ? false : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "not"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_empty$question$_js(V1117[2]))))) ? (shen_tail_call(shen_intmake_string, "(!~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[1]), V1118), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(false, V1117[1]);}) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2]))))))) ? false : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "or"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V1117[1]);}) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2]))))))) ? true : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2])))))) ? (shen_tail_call(shen_intmake_string, "(~A && ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[1]), V1118), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[2][1]), V1118), false), []]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "or"], V1116);}) && (shen_is_type_js(V1117, shen_type_cons) && (shen_is_type_js(V1117[2], shen_type_cons) && (shen_empty$question$_js(V1117[2][2])))))) ? (shen_tail_call(shen_intmake_string, "(~A || ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[1]), V1118), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1117[2][1]), V1118), false), []]])) : shen_fail_obj)))))));});});});});});});
}
js_logic_op;

function js_emit_set(V1120) {
  if (V1120 == undefined) return js_emit_set;
  return (function lambda1358(V1121) {return (V1121 == undefined) ? lambda1358 : new Shen_tco_obj(function() {return (function lambda1357(V1122) {return (V1122 == undefined) ? lambda1357 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(shen_globals[~A[1]] = ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1120), V1122), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1121), V1122), false), []]]));});});});});
}
js_emit_set;

function js_emit_freeze(V1123) {
  if (V1123 == undefined) return js_emit_freeze;
  return (function lambda1359(V1124) {return (V1124 == undefined) ? lambda1359 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(function () {return ~A;})")([shen_tuple, shen_tail_call(shen_get_fn_js(js_tail_call_ret), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1123), V1124), true)), []]));});});
}
js_emit_freeze;

function js_emit_thaw(V1125) {
  if (V1125 == undefined) return js_emit_thaw;
  return (function lambda1361(V1126) {return (V1126 == undefined) ? lambda1361 : new Shen_tco_obj(function() {return (function lambda1360(V1127) {return (V1127 == undefined) ? lambda1360 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V1127);})) ? (shen_tail_call(shen_intmake_string, "shen_tail_call(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1125), V1126), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js(true, V1127);})) ? (shen_tail_call(shen_intmake_string, "(~A())")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1125), V1126), false), []])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_thaw"]))));});});});});
}
js_emit_thaw;

function js_basic_op(V1171) {
  if (V1171 == undefined) return js_basic_op;
  return (function lambda1364(V1172) {return (V1172 == undefined) ? lambda1364 : new Shen_tco_obj(function() {return (function lambda1363(V1173) {return (V1173 == undefined) ? lambda1363 : new Shen_tco_obj(function() {return (function lambda1362(V1174) {return (V1174 == undefined) ? lambda1362 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("true", V1172[1]);}) && (shen_empty$question$_js(V1172[2])))))) ? "true" : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("false", V1172[1]);}) && (shen_empty$question$_js(V1172[2])))))) ? "false" : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && ((shen_empty$question$_js(V1172[2])) && (typeof(V1172[1]) == 'string'))))) ? (shen_tail_call(shen_intmake_string, "[shen_type_symbol, ~A]")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_esc_obj), shen_tail_call(shen_get_fn_js(js_str_js_from_shen), V1172[1])), V1173), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "intern"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_intmake_string, "shen_intern_js(~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "[shen_type_cons, ~A, ~A]")([shen_tuple, X, [shen_tuple, Y, []]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false)))
 : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "[shen_tuple, ~A, ~A]")([shen_tuple, X, [shen_tuple, Y, []]]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false)))
 : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "set"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_set), V1172[1]), V1172[2][1])(V1173)) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "thaw"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_thaw), V1172[1]), V1173)(V1174)) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173)(true)) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "hd"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_intmake_string, "~A[1]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "tl"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_empty$question$_js(V1172[2]))))) ? (shen_tail_call(shen_intmake_string, "~A[2]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), []])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cn"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_intmake_string, "(~A + ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), []]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "pos"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_intmake_string, "~A[~A]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), []]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "address_$gt$"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_is_type_js(V1172[2][2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "shen_absvector_set_js(~A, ~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][2][1]), V1173), false), []]]])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_address"], V1171);}) && (shen_is_type_js(V1172, shen_type_cons) && (shen_is_type_js(V1172[2], shen_type_cons) && (shen_empty$question$_js(V1172[2][2])))))) ? (shen_tail_call(shen_intmake_string, "shen_absvector_ref_js(~A, ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[1]), V1173), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1172[2][1]), V1173), false), []]])) : shen_fail_obj)))))))))))))));});});});});});});
}
js_basic_op;

function js_emit_do(V1175) {
  if (V1175 == undefined) return js_emit_do;
  return (function lambda1368(V1176) {return (V1176 == undefined) ? lambda1368 : new Shen_tco_obj(function() {return (function lambda1367(V1177) {return (V1177 == undefined) ? lambda1367 : new Shen_tco_obj(function() {return (function lambda1366(V1178) {return (V1178 == undefined) ? lambda1366 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1175, shen_type_cons) && (shen_empty$question$_js(V1175[2])))) ? ((function(Do) {return new Shen_tco_obj(function() {return ((function(Sep) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "(~A,~%  ~A)")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join), Do), Sep), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1175[1]), V1176), V1177), []]]));});})(shen_tail_call(shen_tail_call(shen_intmake_string, ",~%  "), [])))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1365(Y) {return (Y == undefined) ? lambda1365 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), Y), V1176)(false));});})), shen_tail_call(shen_reverse, V1178))))
 : ((shen_is_type_js(V1175, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_do), V1175[2]), V1176), V1177)([shen_type_cons, V1175[1], V1178])) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_do"]))));});});});});});});
}
js_emit_do;

function js_std_op(V1199) {
  if (V1199 == undefined) return js_std_op;
  return (function lambda1371(V1200) {return (V1200 == undefined) ? lambda1371 : new Shen_tco_obj(function() {return (function lambda1370(V1201) {return (V1201 == undefined) ? lambda1370 : new Shen_tco_obj(function() {return (function lambda1369(V1202) {return (V1202 == undefined) ? lambda1369 : new Shen_tco_obj(function() {return ((function(Freeze) {return new Shen_tco_obj(function() {return (((shen_is_type_js(V1200, shen_type_cons) && (shen_empty$question$_js(V1200[2])))) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (Freeze()) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_predicate_op), V1199), V1200[1]), V1201), V1202)))
 : (Freeze()));});})((function () {return new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Freeze) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V1199);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (Freeze()) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_equality_op), V1200), V1201), V1202)))
 : (Freeze()));});})((function () {return new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "trap_error"], V1199);}) && (shen_is_type_js(V1200, shen_type_cons) && (shen_is_type_js(V1200[2], shen_type_cons) && (shen_is_type_js(V1200[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V1200[2][1][1]);}) && (shen_is_type_js(V1200[2][1][2], shen_type_cons) && (shen_is_type_js(V1200[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1200[2][1][2][2][2])) && (shen_empty$question$_js(V1200[2][2]))))))))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_trap_error), V1200[1]), V1200[2][1][2][1]), V1200[2][1][2][2][1]), V1201)(V1202)) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_do"], V1199);})) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_do), V1200), V1201), V1202)([])) : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail"], V1199);}) && (shen_empty$question$_js(V1200)))) ? "shen_fail_obj" : shen_fail_obj))) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_basic_op), V1199), V1200), V1201), V1202)))
 : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_order_op), V1199), V1200), V1201), V1202)))
 : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_logic_op), V1199), V1200), V1201), V1202)))
;});})))
 : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_math_op), V1199), V1200), V1201), V1202)))
;});})))
;});});});});});});
}
js_std_op;

function js_func_arg(V1203) {
  if (V1203 == undefined) return js_func_arg;
  return (function lambda1372(V1204) {return (V1204 == undefined) ? lambda1372 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1204, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1204), V1203)(false)) : (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1204), V1203)(false)));});});
}
js_func_arg;

function js_from_kl_expr(V1225) {
  if (V1225 == undefined) return js_from_kl_expr;
  return (function lambda1374(V1226) {return (V1226 == undefined) ? lambda1374 : new Shen_tco_obj(function() {return (function lambda1373(V1227) {return (V1227 == undefined) ? lambda1373 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1225, shen_fail_obj);})) ? "shen_fail_obj" : (((shen_tail_call(function() {return shen_equal$question$_js(true, V1225);}) && (!shen_tail_call(shen_tail_call(shen_element$question$, true), V1226)))) ? "true" : (((shen_tail_call(function() {return shen_equal$question$_js(false, V1225);}) && (!shen_tail_call(shen_tail_call(shen_element$question$, false), V1226)))) ? "false" : ((shen_tail_call(shen_tail_call(shen_element$question$, V1225), V1226)) ? (shen_get_fn_js(js_sym_js_from_shen)(V1225)) : ((shen_is_type_js(V1225, shen_type_symbol)) ? (shen_tail_call(shen_intmake_string, "[shen_type_symbol, ~S]")([shen_tuple, shen_tail_call(shen_get_fn_js(js_str_js_from_shen), shen_tail_call(shen_str, V1225)), []])) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && ((shen_empty$question$_js(V1225[2][2])) && (shen_tail_call(shen_tail_call(shen_element$question$, V1225[2][1]), V1226) && (!shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V1225[2][1])))))))) ? (shen_get_fn_js(js_sym_js_from_shen)(V1225[2][1])) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_func_name), V1225[2][1])(V1226)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "[shen_type_cons, ~A, ~A]")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][1]), V1226), false), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][2][1]), V1226), false), []]])) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "type"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2]))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][1]), V1226)(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(js_emit_lambda), V1225[2][1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[2][2][1]), [shen_type_cons, V1225[2][1], V1226]), true))) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_is_type_js(V1225[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2][2])))))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_let), V1225[2][2][2][1]), [shen_type_cons, V1225[2][1], V1226]), [shen_type_cons, [shen_type_cons, V1225[2][1], V1225[2][2][1]], []])(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cond"], V1225[1]);}))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond), V1225[2]), V1226)(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_is_type_js(V1225[2][2], shen_type_cons) && (shen_is_type_js(V1225[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2][2][2])))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_cond), [shen_type_cons, [shen_type_cons, V1225[2][1], [shen_type_cons, V1225[2][2][1], []]], [shen_type_cons, [shen_type_cons, true, V1225[2][2][2]], []]]), V1226)(V1227)) : (((shen_is_type_js(V1225, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "freeze"], V1225[1]);}) && (shen_is_type_js(V1225[2], shen_type_cons) && (shen_empty$question$_js(V1225[2][2])))))) ? (shen_tail_call(shen_get_fn_js(js_emit_freeze), V1225[2][1])(V1226)) : ((function(Freeze) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V1225, shen_type_cons)) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? (Freeze()) : Result);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_std_op), V1225[1]), V1225[2]), V1226), V1227)))
 : (Freeze()));});})((function () {return new Shen_tco_obj(function() {return (((shen_is_type_js(V1225, shen_type_cons) && shen_tail_call(shen_tail_call(shen_element$question$, V1225[1]), V1226))) ? ((function(Args) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), V1225[1]), V1226), true), Args)(V1227));});})(shen_tail_call(shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_func_arg), V1226)), V1225[2])))
 : (((shen_is_type_js(V1225, shen_type_cons) && shen_is_type_js(V1225[1], shen_type_cons))) ? ((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), F), V1226), false), shen_tail_call(shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_func_arg), V1226)), V1225[2]))(V1227));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1225[1]), V1226), false)))
 : (((shen_is_type_js(V1225, shen_type_cons) && shen_is_type_js(V1225[1], shen_type_symbol))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_funcall), V1225[1]), V1226), (!shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V1225[1]))), shen_tail_call(shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_func_arg), V1226)), V1225[2]))(V1227)) : (shen_tail_call(shen_get_fn_js(js_esc_obj), V1225)(V1226)))));});})))
))))))))))))));});});});});
}
js_from_kl_expr;

function js_unwind_defun_lambda(V1228) {
  if (V1228 == undefined) return js_unwind_defun_lambda;
  return (function lambda1376(V1229) {return (V1229 == undefined) ? lambda1376 : new Shen_tco_obj(function() {return (function lambda1375(V1230) {return (V1230 == undefined) ? lambda1375 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1228, shen_type_cons) && (shen_empty$question$_js(V1228[2])))) ? (shen_tail_call(shen_get_fn_js(js_emit_lambda), V1228[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1229), [shen_type_cons, V1228[1], V1230]), true))) : ((shen_is_type_js(V1228, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(js_emit_lambda), V1228[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_defun_lambda), V1228[2]), V1229), [shen_type_cons, V1228[1], V1230]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_unwind_defun_lambda"]))));});});});});
}
js_unwind_defun_lambda;

function js_emit_defun_1(V1231) {
  if (V1231 == undefined) return js_emit_defun_1;
  return (function lambda1378(V1232) {return (V1232 == undefined) ? lambda1378 : new Shen_tco_obj(function() {return (function lambda1377(V1233) {return (V1233 == undefined) ? lambda1377 : new Shen_tco_obj(function() {return ((function(S1) {return new Shen_tco_obj(function() {return ((function(S) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, S)([shen_tuple, V1231, [shen_tuple, V1232, [shen_tuple, S1, [shen_tuple, V1233, [shen_tuple, V1231, []]]]]]));});})("function ~A(~A) {~%  ~A;~%  return ~A;~%}~%~A;~%"))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "if (~A == undefined) return ~A"), [shen_tuple, shen_tail_call(shen_get_fn_js(js_sym_js_from_shen), V1232), [shen_tuple, V1231, []]])))
;});});});});
}
js_emit_defun_1;

function js_emit_defun(V1234) {
  if (V1234 == undefined) return js_emit_defun;
  return (function lambda1380(V1235) {return (V1235 == undefined) ? lambda1380 : new Shen_tco_obj(function() {return (function lambda1379(V1236) {return (V1236 == undefined) ? lambda1379 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1235))) ? (shen_tail_call(shen_intmake_string, "function ~A() {return ~A;}~%~A;~%")([shen_tuple, V1234, [shen_tuple, V1236, [shen_tuple, V1234, []]]])) : (((shen_is_type_js(V1235, shen_type_cons) && (shen_empty$question$_js(V1235[2])))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_defun_1), V1234), V1235[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1236), V1235), true))) : ((shen_is_type_js(V1235, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_defun_1), V1234), V1235[1])(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_unwind_defun_lambda), V1235[2]), V1236), [shen_type_cons, V1235[1], []]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_emit_defun"])))));});});});});
}
js_emit_defun;

function js_js_from_kl_toplevel(V1253) {
  if (V1253 == undefined) return js_js_from_kl_toplevel;
  return (function lambda1383(V1254) {return (V1254 == undefined) ? lambda1383 : new Shen_tco_obj(function() {return (function lambda1382(V1255) {return (V1255 == undefined) ? lambda1382 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "set"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && (shen_empty$question$_js(V1253[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_set), V1253[2][1]), V1253[2][2][1]), []), []])) : (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && (shen_is_type_js(V1253[2][2][2], shen_type_cons) && ((shen_empty$question$_js(V1253[2][2][2][2])) && (shen_tail_call(function() {return shen_equal$question$_js(true, V1254);}) && shen_tail_call(shen_get_fn_js(js_js_int_func$question$), V1253[2][1]))))))))) ? "" : (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && ((shen_empty$question$_js(V1253[2][2][1])) && (shen_is_type_js(V1253[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1253[2][2][2][2]))))))))) ? (shen_tail_call(shen_intmake_string, "function ~A() {return ~A;}~%~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_func_name), V1253[2][1]), []), [shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1253[2][2][2][1]), []), true), [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_func_name), V1253[2][1]), []), []]]])) : (((shen_is_type_js(V1253, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1253[1]);}) && (shen_is_type_js(V1253[2], shen_type_cons) && (shen_is_type_js(V1253[2][2], shen_type_cons) && (shen_is_type_js(V1253[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1253[2][2][2][2])))))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_emit_defun), shen_tail_call(shen_tail_call(shen_get_fn_js(js_func_name), V1253[2][1]), [])), V1253[2][2][1])(V1253[2][2][2][1])) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V1255);})) ? (shen_tail_call(shen_intmake_string, "~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_from_kl_expr), V1253), []), false), []])) : ((shen_tail_call(function() {return shen_equal$question$_js(true, V1255);})) ? ((function(T) {return new Shen_tco_obj(function() {return ((function(E) {return new Shen_tco_obj(function() {return ((function(Sep) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intmake_string, "~A;~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(js_str_join), E), Sep), []]));});})(shen_tail_call(shen_tail_call(shen_intmake_string, ";~%"), [])))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1381(V1253) {return (V1253 == undefined) ? lambda1381 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_from_kl_toplevel), V1253), V1254)(false));});})), T)))
;});})(shen_tail_call(shen_get_fn_js(js_defun_to_toplevel), V1253)))
 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_from_kl_toplevel"]))))))));});});});});
}
js_js_from_kl_toplevel;

function js_collect_defuns(V1256) {
  if (V1256 == undefined) return js_collect_defuns;
  return (function lambda1385(V1257) {return (V1257 == undefined) ? lambda1385 : new Shen_tco_obj(function() {return (function lambda1384(V1258) {return (V1258 == undefined) ? lambda1384 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1256))) ? [shen_tuple, shen_tail_call(shen_reverse, V1257), V1258] : ((shen_is_type_js(V1256, shen_type_cons)) ? ((function(X) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_collect_defuns), V1256[2]), [shen_type_cons, shen_tail_call(shen_fst, X), V1257])(shen_tail_call(shen_snd, X)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(js_defun_to_toplevel_aux), V1256[1]), V1258)))
 : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_collect_defuns"]))));});});});});
}
js_collect_defuns;

function js_defun_to_toplevel_aux(V1259) {
  if (V1259 == undefined) return js_defun_to_toplevel_aux;
  return (function lambda1386(V1260) {return (V1260 == undefined) ? lambda1386 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1259, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1259[1]);}) && (shen_is_type_js(V1259[2], shen_type_cons) && (shen_is_type_js(V1259[2][2], shen_type_cons) && (shen_is_type_js(V1259[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1259[2][2][2][2])))))))) ? [shen_tuple, V1259[2][1], [shen_type_cons, V1259, V1260]] : ((shen_is_type_js(V1259, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(js_collect_defuns), V1259), [])(V1260)) : [shen_tuple, V1259, V1260]));});});
}
js_defun_to_toplevel_aux;

function js_defun_to_toplevel(V1261) {
  if (V1261 == undefined) return js_defun_to_toplevel;
  return ((function(R) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_append, shen_tail_call(shen_reverse, shen_tail_call(shen_snd, R)))([shen_type_cons, shen_tail_call(shen_fst, R), []]));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(js_defun_to_toplevel_aux), V1261), [])))
;
}
js_defun_to_toplevel;

(shen_globals[[shen_type_symbol, "js_js_skip_internals"][1]] = true);

function js_from_kl(V1262) {
  if (V1262 == undefined) return js_from_kl;
  return (shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_from_kl_toplevel), V1262), shen_tail_call(shen_value, [shen_type_symbol, "js_js_skip_internals"]))(true));
}
js_from_kl;

function js_js_from_kl_all(V1263) {
  if (V1263 == undefined) return js_js_from_kl_all;
  return (function lambda1387(V1264) {return (V1264 == undefined) ? lambda1387 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1263))) ? V1264 : ((shen_is_type_js(V1263, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(js_js_from_kl_all), V1263[2])(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A~%"), [shen_tuple, V1264, [shen_tuple, shen_tail_call(shen_get_fn_js(js_from_kl), V1263[1]), []]]))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_from_kl_all"]))));});});
}
js_js_from_kl_all;

function js_js_write_string(V1265) {
  if (V1265 == undefined) return js_js_write_string;
  return (function lambda1389(V1266) {return (V1266 == undefined) ? lambda1389 : new Shen_tco_obj(function() {return (function lambda1388(V1267) {return (V1267 == undefined) ? lambda1388 : new Shen_tco_obj(function() {return new Shen_tco_obj(function() {return trap_error_js(function() {return (shen_tail_call(shen_tail_call(shen_pr, V1265[V1266]), V1267),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_write_string), V1265), (V1266 + 1)), V1267));}, function(E) {return true;});});});});});});
}
js_js_write_string;

function js_js_dump_exprs_to_file(V1270) {
  if (V1270 == undefined) return js_js_dump_exprs_to_file;
  return (function lambda1390(V1271) {return (V1271 == undefined) ? lambda1390 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1270))) ? true : ((shen_is_type_js(V1270, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_write_string), shen_tail_call(shen_get_fn_js(js_from_kl), V1270[1])), 0), V1271),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_write_string), shen_tail_call(shen_tail_call(shen_intmake_string, "~%"), [])), 0), V1271),
  (shen_tail_call(shen_get_fn_js(js_js_dump_exprs_to_file), V1270[2])(V1271)))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "js_js_dump_exprs_to_file"]))));});});
}
js_js_dump_exprs_to_file;

function js_dump_to_file(V1272) {
  if (V1272 == undefined) return js_dump_to_file;
  return (function lambda1391(V1273) {return (V1273 == undefined) ? lambda1391 : new Shen_tco_obj(function() {return ((function(F) {return new Shen_tco_obj(function() {return ((function(R) {return new Shen_tco_obj(function() {return ((function(R2) {return new Shen_tco_obj(function() {return true;});})(shen_tail_call(shen_close, F)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(js_js_dump_exprs_to_file), V1272), F)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), V1273), [shen_type_symbol, "out"])))
;});});
}
js_dump_to_file;

function js_fix_eval(V1278) {
  if (V1278 == undefined) return js_fix_eval;
  return (function lambda1392(V1279) {return (V1279 == undefined) ? lambda1392 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1279, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V1279[1]);}) && shen_is_type_js(V1279[2], shen_type_cons)))) ? (shen_get_fn_js(shen_out)(V1279)) : ((shen_is_type_js(V1279, shen_type_cons)) ? (shen_tail_call(shen_map, shen_tail_call(shen_get_fn_js(js_fix_eval), V1278))(V1279)) : V1279));});});
}
js_fix_eval;

function js_js_dump_shen_file(V1280) {
  if (V1280 == undefined) return js_js_dump_shen_file;
  return (function lambda1393(V1281) {return (V1281 == undefined) ? lambda1393 : new Shen_tco_obj(function() {return ((function(Kl) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(js_dump_to_file), Kl)(V1281));});})(shen_tail_call(shen_tail_call(shen_map, shen_out), shen_tail_call(shen_read_file, V1280))))
;});});
}
js_js_dump_shen_file;



//## FILE js/core.js

;

function shen_shen_$gt$kl(V363) {
  if (V363 == undefined) return shen_shen_$gt$kl;
  return (function lambda1396(V364) {return (V364 == undefined) ? lambda1396 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_compile, (function lambda1394(V365) {return (V365 == undefined) ? lambda1394 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$define$gt$)(V365));});})), [shen_type_cons, V363, V364])((function lambda1395(X) {return (X == undefined) ? lambda1395 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_shen_syntax_error), V363)(X));});})));});});
}
shen_shen_$gt$kl;

function shen_shen_syntax_error(V366) {
  if (V366 == undefined) return shen_shen_syntax_error;
  return (function lambda1397(V367) {return (V367 == undefined) ? lambda1397 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "syntax error in ~A here:~%~% ~A~%")([shen_tuple, V366, [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V367), []]]));});});
}
shen_shen_syntax_error;

function shen_$lt$define$gt$(V368) {
  if (V368 == undefined) return shen_$lt$define$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_machine$_code), shen_tail_call(shen_snd, Parse$_$lt$name$gt$)), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V368))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$signature$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_machine$_code), shen_tail_call(shen_snd, Parse$_$lt$name$gt$)), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$signature$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V368))
))
;
}
shen_$lt$define$gt$;

function shen_$lt$name$gt$(V369) {
  if (V369 == undefined) return shen_$lt$name$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V369), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V369)[2]), shen_tail_call(shen_snd, V369)))), (((shen_is_type_js(shen_tail_call(shen_fst, V369)[1], shen_type_symbol) && (!shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), shen_tail_call(shen_fst, V369)[1])))) ? shen_tail_call(shen_fst, V369)[1] : shen_tail_call(shen_tail_call(shen_interror, "~A is not a legitimate functor.~%"), [shen_tuple, shen_tail_call(shen_fst, V369)[1], []]))) : shen_fail_obj)))
;
}
shen_$lt$name$gt$;

function shen_sysfunc$question$(V370) {
  if (V370 == undefined) return shen_sysfunc$question$;
  return (shen_tail_call(shen_element$question$, V370)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$system$asterisk$"])));
}
shen_sysfunc$question$;

function shen_$lt$signature$gt$(V371) {
  if (V371 == undefined) return shen_$lt$signature$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V371), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$cbraceopen$"], shen_tail_call(shen_fst, V371)[1]);}))) ? shen_tail_call((function(Parse$_$lt$signature_help$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature_help$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$cbraceclose$"], shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)))), shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_get_fn_js(shen_curry_type), shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)))) : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature_help$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V371)[2]), shen_tail_call(shen_snd, V371))))
 : shen_fail_obj)))
;
}
shen_$lt$signature$gt$;

function shen_curry_type(V374) {
  if (V374 == undefined) return shen_curry_type;
  return (((shen_is_type_js(V374, shen_type_cons) && (shen_is_type_js(V374[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V374[2][1]);}) && (shen_is_type_js(V374[2][2], shen_type_cons) && (shen_is_type_js(V374[2][2][2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V374[2][2][2][1]);}))))))) ? (shen_get_fn_js(shen_curry_type)([shen_type_cons, V374[1], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, V374[2][2], []]]])) : (((shen_is_type_js(V374, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V374[1]);}) && (shen_is_type_js(V374[2], shen_type_cons) && (shen_is_type_js(V374[2][2], shen_type_cons) && (shen_empty$question$_js(V374[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry_type), V374[2][1]), []]] : (((shen_is_type_js(V374, shen_type_cons) && (shen_is_type_js(V374[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V374[2][1]);}) && (shen_is_type_js(V374[2][2], shen_type_cons) && (shen_is_type_js(V374[2][2][2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V374[2][2][2][1]);}))))))) ? (shen_get_fn_js(shen_curry_type)([shen_type_cons, V374[1], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, V374[2][2], []]]])) : ((shen_is_type_js(V374, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1398(V375) {return (V375 == undefined) ? lambda1398 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_curry_type)(V375));});}))(V374)) : V374))));
}
shen_curry_type;

function shen_$lt$signature_help$gt$(V376) {
  if (V376 == undefined) return shen_$lt$signature_help$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V376))
))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V376), shen_type_cons)) ? shen_tail_call((function(Parse$_$lt$signature_help$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature_help$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$signature_help$gt$)), ((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V376)[1]), [shen_type_cons, [shen_type_symbol, "$cbraceopen$"], [shen_type_cons, [shen_type_symbol, "$cbraceclose$"], []]])) ? shen_fail_obj : [shen_type_cons, shen_tail_call(shen_fst, V376)[1], shen_tail_call(shen_snd, Parse$_$lt$signature_help$gt$)])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature_help$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V376)[2]), shen_tail_call(shen_snd, V376))))
 : shen_fail_obj)))
;
}
shen_$lt$signature_help$gt$;

function shen_$lt$rules$gt$(V377) {
  if (V377 == undefined) return shen_$lt$rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rule$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rule$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$rule$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rule$gt$), V377))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$rules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$rule$gt$), shen_tail_call(shen_snd, Parse$_$lt$rules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rules$gt$), Parse$_$lt$rule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rule$gt$), V377))
))
;
}
shen_$lt$rules$gt$;

function shen_$lt$rule$gt$(V378) {
  if (V378 == undefined) return shen_$lt$rule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_choicepoint$excl$"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$action$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$guard$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_choicepoint$excl$"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]], []]]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$action$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$guard$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]], []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V378))
))
;
}
shen_$lt$rule$gt$;

function shen_fail$_if(V379) {
  if (V379 == undefined) return shen_fail$_if;
  return (function lambda1399(V380) {return (V380 == undefined) ? lambda1399 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(V379), V380)) ? shen_fail_obj : V380);});});
}
shen_fail$_if;

function shen_succeeds$question$(V385) {
  if (V385 == undefined) return shen_succeeds$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V385, shen_fail_obj);})) ? false : true);
}
shen_succeeds$question$;

function shen_$lt$patterns$gt$(V386) {
  if (V386 == undefined) return shen_$lt$patterns$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V386))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), Parse$_$lt$pattern$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V386))
))
;
}
shen_$lt$patterns$gt$;

function shen_$lt$pattern$gt$(V387) {
  if (V387 == undefined) return shen_$lt$pattern$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$simple$_pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$simple$_pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$simple$_pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$simple$_pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$simple$_pattern$gt$), V387))
))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), ((shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_interror, "~A is not a legitimate constructor~%"), [shen_tuple, shen_tail_call(shen_fst, V387)[1], []]) : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(0, shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))))[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))))))), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 0, []]])) : shen_fail_obj) : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V387), shen_type_cons) && shen_is_type_js(shen_tail_call(shen_fst, V387)[1], shen_type_cons))) ? shen_tail_call(shen_get_fn_js(shen_snd_or_fail), (((shen_is_type_js(shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[1]);}))) ? shen_tail_call((function(Parse$_$lt$pattern1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$pattern2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[2]), shen_tail_call(shen_snd, V387)))), [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern1$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$pattern2$gt$), []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern2$gt$), Parse$_$lt$pattern1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern1$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387)))[2]), shen_tail_call(shen_snd, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V387)[1]), shen_tail_call(shen_snd, V387))))))
 : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$pattern$gt$;

function shen_$lt$simple$_pattern$gt$(V388) {
  if (V388 == undefined) return shen_$lt$simple$_pattern$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V388), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V388)[2]), shen_tail_call(shen_snd, V388)))), ((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V388)[1]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$_"], []]])) ? shen_fail_obj : shen_tail_call(shen_fst, V388)[1])) : shen_fail_obj)))
 : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V388), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V388)[2]), shen_tail_call(shen_snd, V388)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V388)[1], [shen_type_symbol, "$_"]);})) ? shen_tail_call(shen_gensym, [shen_type_symbol, "X"]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$simple$_pattern$gt$;

function shen_$lt$pattern1$gt$(V389) {
  if (V389 == undefined) return shen_$lt$pattern1$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V389))
))
;
}
shen_$lt$pattern1$gt$;

function shen_$lt$pattern2$gt$(V390) {
  if (V390 == undefined) return shen_$lt$pattern2$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$pattern$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$pattern$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$pattern$gt$)), shen_tail_call(shen_snd, Parse$_$lt$pattern$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$pattern$gt$), V390))
))
;
}
shen_$lt$pattern2$gt$;

function shen_$lt$action$gt$(V391) {
  if (V391 == undefined) return shen_$lt$action$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V391), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V391)[2]), shen_tail_call(shen_snd, V391)))), shen_tail_call(shen_fst, V391)[1]) : shen_fail_obj)))
;
}
shen_$lt$action$gt$;

function shen_$lt$guard$gt$(V392) {
  if (V392 == undefined) return shen_$lt$guard$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V392), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V392)[2]), shen_tail_call(shen_snd, V392)))), shen_tail_call(shen_fst, V392)[1]) : shen_fail_obj)))
;
}
shen_$lt$guard$gt$;

function shen_compile$_to$_machine$_code(V393) {
  if (V393 == undefined) return shen_compile$_to$_machine$_code;
  return (function lambda1400(V394) {return (V394 == undefined) ? lambda1400 : new Shen_tco_obj(function() {return ((function(Lambda$plus$) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return ((function(Record) {return new Shen_tco_obj(function() {return KL;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_record_source), V393), KL)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_kl), V393), Lambda$plus$)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compile$_to$_lambda$plus$), V393), V394)))
;});});
}
shen_compile$_to$_machine$_code;

function shen_record_source(V397) {
  if (V397 == undefined) return shen_record_source;
  return (function lambda1401(V398) {return (V398 == undefined) ? lambda1401 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V397), [shen_type_symbol, "shen_source"]), V398)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]))));});});
}
shen_record_source;

function shen_compile$_to$_lambda$plus$(V399) {
  if (V399 == undefined) return shen_compile$_to$_lambda$plus$;
  return (function lambda1405(V400) {return (V400 == undefined) ? lambda1405 : new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return ((function(Variables) {return new Shen_tco_obj(function() {return ((function(Linear) {return new Shen_tco_obj(function() {return ((function(Abstractions) {return new Shen_tco_obj(function() {return ((function(Applications) {return new Shen_tco_obj(function() {return [shen_type_cons, Variables, [shen_type_cons, Applications, []]];});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1404(X) {return (X == undefined) ? lambda1404 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_application$_build), Variables)(X));});})), Abstractions)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1403(V401) {return (V401 == undefined) ? lambda1403 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_abstract$_rule)(V401));});})), Linear)))
;});})(shen_tail_call(shen_tail_call(shen_map, [shen_type_symbol, "shen_linearise"]), V400)))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), Arity)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1402(Rule) {return (Rule == undefined) ? lambda1402 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_free$_variable$_check), V399)(Rule));});})), V400)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aritycheck), V399), V400)))
;});});
}
shen_compile$_to$_lambda$plus$;

function shen_free$_variable$_check(V402) {
  if (V402 == undefined) return shen_free$_variable$_check;
  return (function lambda1406(V403) {return (V403 == undefined) ? lambda1406 : new Shen_tco_obj(function() {return (((shen_is_type_js(V403, shen_type_cons) && (shen_is_type_js(V403[2], shen_type_cons) && (shen_empty$question$_js(V403[2][2]))))) ? ((function(Bound) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_free$_variable$_warnings), V402)(Free));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), Bound), V403[2][1])))
;});})(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V403[1])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_free$_variable$_check"])));});});
}
shen_free$_variable$_check;

function shen_extract$_vars(V404) {
  if (V404 == undefined) return shen_extract$_vars;
  return ((shen_tail_call(shen_variable$question$, V404)) ? [shen_type_cons, V404, []] : ((shen_is_type_js(V404, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_get_fn_js(shen_extract$_vars), V404[1]))(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V404[2]))) : []));
}
shen_extract$_vars;

function shen_extract$_free$_vars(V413) {
  if (V413 == undefined) return shen_extract$_free$_vars;
  return (function lambda1407(V414) {return (V414 == undefined) ? lambda1407 : new Shen_tco_obj(function() {return (((shen_tail_call(shen_variable$question$, V414) && (!shen_tail_call(shen_tail_call(shen_element$question$, V414), V413)))) ? [shen_type_cons, V414, []] : (((shen_is_type_js(V414, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V414[1]);}) && (shen_is_type_js(V414[2], shen_type_cons) && (shen_is_type_js(V414[2][2], shen_type_cons) && (shen_empty$question$_js(V414[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), [shen_type_cons, V414[2][1], V413])(V414[2][2][1])) : (((shen_is_type_js(V414, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V414[1]);}) && (shen_is_type_js(V414[2], shen_type_cons) && (shen_is_type_js(V414[2][2], shen_type_cons) && (shen_is_type_js(V414[2][2][2], shen_type_cons) && (shen_empty$question$_js(V414[2][2][2][2])))))))) ? (shen_tail_call(shen_union, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V413), V414[2][2][1]))(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), [shen_type_cons, V414[2][1], V413]), V414[2][2][2][1]))) : ((shen_is_type_js(V414, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V413), V414[1]))(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_extract$_free$_vars), V413), V414[2]))) : []))));});});
}
shen_extract$_free$_vars;

function shen_free$_variable$_warnings(V417) {
  if (V417 == undefined) return shen_free$_variable$_warnings;
  return (function lambda1408(V418) {return (V418 == undefined) ? lambda1408 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V418))) ? [shen_type_symbol, "$_"] : ((function(Warning) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_list$_variables)(V418));});})(shen_tail_call(shen_tail_call(shen_intoutput, "~%The following variables are free in ~A: "), [shen_tuple, V417, []])))
);});});
}
shen_free$_variable$_warnings;

function shen_list$_variables(V419) {
  if (V419 == undefined) return shen_list$_variables;
  return (((shen_is_type_js(V419, shen_type_cons) && (shen_empty$question$_js(V419[2])))) ? (shen_tail_call(shen_intoutput, "~A~%")([shen_tuple, V419[1], []])) : ((shen_is_type_js(V419, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_intoutput, "~A, "), [shen_tuple, V419[1], []]),
  (shen_get_fn_js(shen_list$_variables)(V419[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_list$_variables"]))));
}
shen_list$_variables;

function shen_linearise(V420) {
  if (V420 == undefined) return shen_linearise;
  return (((shen_is_type_js(V420, shen_type_cons) && (shen_is_type_js(V420[2], shen_type_cons) && (shen_empty$question$_js(V420[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), shen_tail_call(shen_get_fn_js(shen_flatten), V420[1])), V420[1])(V420[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise"])));
}
shen_linearise;

function shen_flatten(V421) {
  if (V421 == undefined) return shen_flatten;
  return (((shen_empty$question$_js(V421))) ? [] : ((shen_is_type_js(V421, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(shen_flatten), V421[1]))(shen_tail_call(shen_get_fn_js(shen_flatten), V421[2]))) : [shen_type_cons, V421, []]));
}
shen_flatten;

function shen_linearise$_help(V422) {
  if (V422 == undefined) return shen_linearise$_help;
  return (function lambda1410(V423) {return (V423 == undefined) ? lambda1410 : new Shen_tco_obj(function() {return (function lambda1409(V424) {return (V424 == undefined) ? lambda1409 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V422))) ? [shen_type_cons, V423, [shen_type_cons, V424, []]] : ((shen_is_type_js(V422, shen_type_cons)) ? (((shen_tail_call(shen_variable$question$, V422[1]) && shen_tail_call(shen_tail_call(shen_element$question$, V422[1]), V422[2]))) ? ((function(Var) {return new Shen_tco_obj(function() {return ((function(NewAction) {return new Shen_tco_obj(function() {return ((function(NewPatts) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), V422[2]), NewPatts)(NewAction));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V422[1]), Var), V423)))
;});})([shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V422[1], [shen_type_cons, Var, []]]], [shen_type_cons, V424, []]]]))
;});})(shen_tail_call(shen_gensym, V422[1])))
 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_help), V422[2]), V423)(V424))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise$_help"]))));});});});});
}
shen_linearise$_help;

function shen_linearise$_X(V433) {
  if (V433 == undefined) return shen_linearise$_X;
  return (function lambda1412(V434) {return (V434 == undefined) ? lambda1412 : new Shen_tco_obj(function() {return (function lambda1411(V435) {return (V435 == undefined) ? lambda1411 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V435, V433);})) ? V434 : ((shen_is_type_js(V435, shen_type_cons)) ? ((function(L) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(L, V435[1]);})) ? [shen_type_cons, V435[1], shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V433), V434), V435[2])] : [shen_type_cons, L, V435[2]]);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_linearise$_X), V433), V434), V435[1])))
 : V435));});});});});
}
shen_linearise$_X;

function shen_aritycheck(V437) {
  if (V437 == undefined) return shen_aritycheck;
  return (function lambda1413(V438) {return (V438 == undefined) ? lambda1413 : new Shen_tco_obj(function() {return (((shen_is_type_js(V438, shen_type_cons) && (shen_is_type_js(V438[1], shen_type_cons) && (shen_is_type_js(V438[1][2], shen_type_cons) && ((shen_empty$question$_js(V438[1][2][2])) && (shen_empty$question$_js(V438[2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_aritycheck_action), V438[1][2][1]),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aritycheck_name), V437), shen_tail_call(shen_arity, V437))(shen_tail_call(shen_length, V438[1][1])))) : (((shen_is_type_js(V438, shen_type_cons) && (shen_is_type_js(V438[1], shen_type_cons) && (shen_is_type_js(V438[1][2], shen_type_cons) && ((shen_empty$question$_js(V438[1][2][2])) && (shen_is_type_js(V438[2], shen_type_cons) && (shen_is_type_js(V438[2][1], shen_type_cons) && (shen_is_type_js(V438[2][1][2], shen_type_cons) && (shen_empty$question$_js(V438[2][1][2][2])))))))))) ? ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_length, V438[1][1]), shen_tail_call(shen_length, V438[2][1][1]));})) ? (shen_tail_call(shen_get_fn_js(shen_aritycheck_action), [shen_type_symbol, "Action"]),
  (shen_tail_call(shen_get_fn_js(shen_aritycheck), V437)(V438[2]))) : (shen_tail_call(shen_interror, "arity error in ~A~%")([shen_tuple, V437, []]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_aritycheck"]))));});});
}
shen_aritycheck;

function shen_aritycheck_name(V447) {
  if (V447 == undefined) return shen_aritycheck_name;
  return (function lambda1415(V448) {return (V448 == undefined) ? lambda1415 : new Shen_tco_obj(function() {return (function lambda1414(V449) {return (V449 == undefined) ? lambda1414 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(-1, V448);})) ? V449 : ((shen_tail_call(function() {return shen_equal$question$_js(V449, V448);})) ? V449 : (shen_tail_call(shen_tail_call(shen_intoutput, "~%warning: changing the arity of ~A can cause errors.~%"), [shen_tuple, V447, []]),
  V449)));});});});});
}
shen_aritycheck_name;

function shen_aritycheck_action(V455) {
  if (V455 == undefined) return shen_aritycheck_action;
  return ((shen_is_type_js(V455, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aah), V455[1]), V455[2]),
  (shen_tail_call(shen_map, (function lambda1416(V456) {return (V456 == undefined) ? lambda1416 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_aritycheck_action)(V456));});}))(V455))) : [shen_type_symbol, "shen_skip"]);
}
shen_aritycheck_action;

function shen_aah(V457) {
  if (V457 == undefined) return shen_aah;
  return (function lambda1417(V458) {return (V458 == undefined) ? lambda1417 : new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Len) {return new Shen_tco_obj(function() {return ((((Arity > -1) && (Len > Arity))) ? (shen_tail_call(shen_intoutput, "warning: ~A might not like ~A argument~A.~%")([shen_tuple, V457, [shen_tuple, Len, [shen_tuple, (((Len > 1)) ? "s" : ""), []]]])) : [shen_type_symbol, "shen_skip"]);});})(shen_tail_call(shen_length, V458)))
;});})(shen_tail_call(shen_arity, V457)))
;});});
}
shen_aah;

function shen_abstract$_rule(V459) {
  if (V459 == undefined) return shen_abstract$_rule;
  return (((shen_is_type_js(V459, shen_type_cons) && (shen_is_type_js(V459[2], shen_type_cons) && (shen_empty$question$_js(V459[2][2]))))) ? (shen_tail_call(shen_get_fn_js(shen_abstraction$_build), V459[1])(V459[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_abstract$_rule"])));
}
shen_abstract$_rule;

function shen_abstraction$_build(V460) {
  if (V460 == undefined) return shen_abstraction$_build;
  return (function lambda1418(V461) {return (V461 == undefined) ? lambda1418 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V460))) ? V461 : ((shen_is_type_js(V460, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V460[1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_abstraction$_build), V460[2]), V461), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_abstraction$_build"]))));});});
}
shen_abstraction$_build;

function shen_parameters(V462) {
  if (V462 == undefined) return shen_parameters;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V462);})) ? [] : [shen_type_cons, shen_tail_call(shen_gensym, [shen_type_symbol, "V"]), shen_tail_call(shen_get_fn_js(shen_parameters), (V462 - 1))]);
}
shen_parameters;

function shen_application$_build(V463) {
  if (V463 == undefined) return shen_application$_build;
  return (function lambda1419(V464) {return (V464 == undefined) ? lambda1419 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V463))) ? V464 : ((shen_is_type_js(V463, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_application$_build), V463[2])([shen_type_cons, V464, [shen_type_cons, V463[1], []]])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_application$_build"]))));});});
}
shen_application$_build;

function shen_compile$_to$_kl(V465) {
  if (V465 == undefined) return shen_compile$_to$_kl;
  return (function lambda1421(V466) {return (V466 == undefined) ? lambda1421 : new Shen_tco_obj(function() {return (((shen_is_type_js(V466, shen_type_cons) && (shen_is_type_js(V466[2], shen_type_cons) && (shen_empty$question$_js(V466[2][2]))))) ? ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Reduce) {return new Shen_tco_obj(function() {return ((function(CondExpression) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return KL;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V465, [shen_type_cons, V466[1], [shen_type_cons, CondExpression, []]]]]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_cond_expression), V465), V466[1]), Reduce)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1420(V467) {return (V467 == undefined) ? lambda1420 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce)(V467));});})), V466[2][1])))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_store_arity), V465), shen_tail_call(shen_length, V466[1]))))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_compile$_to$_kl"])));});});
}
shen_compile$_to$_kl;

function shen_store_arity(V470) {
  if (V470 == undefined) return shen_store_arity;
  return (function lambda1422(V471) {return (V471 == undefined) ? lambda1422 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V470), [shen_type_symbol, "arity"]), V471)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]))));});});
}
shen_store_arity;

function shen_reduce(V472) {
  if (V472 == undefined) return shen_reduce;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$teststack$asterisk$"][1]] = []),
  ((function(Result) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_tests"], shen_tail_call(shen_reverse, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$teststack$asterisk$"]))], [shen_type_cons, Result, []]];});})(shen_tail_call(shen_get_fn_js(shen_reduce$_help), V472)))
);
}
shen_reduce;

function shen_reduce$_help(V473) {
  if (V473 == undefined) return shen_reduce$_help;
  return (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "cons$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], V473[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "tuple$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], V473[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "shen_$plus$vector$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hdv"], V473[2]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tlv"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V473[1][2][1][1]);}) && (shen_is_type_js(V473[1][2][1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][1][2][2][2])) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "shen_$plus$string$question$"], V473[2]]),
  ((function(Abstraction) {return new Shen_tco_obj(function() {return ((function(Application) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_reduce$_help)(Application));});})([shen_type_cons, [shen_type_cons, Abstraction, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "pos"], [shen_type_cons, V473[2][1], [shen_type_cons, 0, []]]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tlstr"], V473[2]], []]]))
;});})([shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, V473[1][2][1][2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), [shen_type_cons, [shen_type_symbol, "$at$s"], V473[1][2][1][2]]), V473[1][2][2][1]), []]]], []]]]))
) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && ((shen_empty$question$_js(V473[2][2])) && (!shen_tail_call(shen_variable$question$, V473[1][2][1]))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V473[1][2][1], V473[2]]]),
  (shen_get_fn_js(shen_reduce$_help)(V473[1][2][2][1]))) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V473[1][1]);}) && (shen_is_type_js(V473[1][2], shen_type_cons) && (shen_is_type_js(V473[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V473[1][2][2][2])) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2])))))))))) ? (shen_get_fn_js(shen_reduce$_help)(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V473[2][1]), V473[1][2][1]), V473[1][2][2][1]))) : (((shen_is_type_js(V473, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V473[1]);}) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_is_type_js(V473[2][2], shen_type_cons) && (shen_empty$question$_js(V473[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_add$_test), V473[2][1]),
  (shen_get_fn_js(shen_reduce$_help)(V473[2][2][1]))) : (((shen_is_type_js(V473, shen_type_cons) && (shen_is_type_js(V473[2], shen_type_cons) && (shen_empty$question$_js(V473[2][2]))))) ? ((function(Z) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V473[1], Z);})) ? V473 : (shen_get_fn_js(shen_reduce$_help)([shen_type_cons, Z, V473[2]])));});})(shen_tail_call(shen_get_fn_js(shen_reduce$_help), V473[1])))
 : V473))))))));
}
shen_reduce$_help;

function shen_$plus$string$question$(V474) {
  if (V474 == undefined) return shen_$plus$string$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("", V474);})) ? false : (typeof(V474) == 'string'));
}
shen_$plus$string$question$;

function shen_$plus$vector(V475) {
  if (V475 == undefined) return shen_$plus$vector;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V475, shen_tail_call(shen_vector, 0));})) ? false : shen_vector$question$_js(V475));
}
shen_$plus$vector;

function shen_ebr(V484) {
  if (V484 == undefined) return shen_ebr;
  return (function lambda1424(V485) {return (V485 == undefined) ? lambda1424 : new Shen_tco_obj(function() {return (function lambda1423(V486) {return (V486 == undefined) ? lambda1423 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V486, V485);})) ? V484 : (((shen_is_type_js(V486, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V486[1]);}) && (shen_is_type_js(V486[2], shen_type_cons) && (shen_is_type_js(V486[2][2], shen_type_cons) && ((shen_empty$question$_js(V486[2][2][2])) && (shen_tail_call(shen_tail_call(shen_occurrences, V485), V486[2][1]) > 0))))))) ? V486 : (((shen_is_type_js(V486, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V486[1]);}) && (shen_is_type_js(V486[2], shen_type_cons) && (shen_is_type_js(V486[2][2], shen_type_cons) && (shen_is_type_js(V486[2][2][2], shen_type_cons) && ((shen_empty$question$_js(V486[2][2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(V486[2][1], V485);})))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V486[2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V484), V486[2][1]), V486[2][2][1]), V486[2][2][2]]]] : ((shen_is_type_js(V486, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V484), V485), V486[1]), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), V484), V485), V486[2])] : V486))));});});});});
}
shen_ebr;

function shen_add$_test(V489) {
  if (V489 == undefined) return shen_add$_test;
  return (shen_globals[[shen_type_symbol, "shen_$asterisk$teststack$asterisk$"][1]] = [shen_type_cons, V489, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$teststack$asterisk$"])]);
}
shen_add$_test;

function shen_cond_expression(V490) {
  if (V490 == undefined) return shen_cond_expression;
  return (function lambda1426(V491) {return (V491 == undefined) ? lambda1426 : new Shen_tco_obj(function() {return (function lambda1425(V492) {return (V492 == undefined) ? lambda1425 : new Shen_tco_obj(function() {return ((function(Err) {return new Shen_tco_obj(function() {return ((function(Cases) {return new Shen_tco_obj(function() {return ((function(EncodeChoices) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_cond_form)(EncodeChoices));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), Cases), V490)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V492), Err)))
;});})(shen_tail_call(shen_get_fn_js(shen_err_condition), V490)))
;});});});});
}
shen_cond_expression;

function shen_cond_form(V495) {
  if (V495 == undefined) return shen_cond_form;
  return (((shen_is_type_js(V495, shen_type_cons) && (shen_is_type_js(V495[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V495[1][1]);}) && (shen_is_type_js(V495[1][2], shen_type_cons) && (shen_empty$question$_js(V495[1][2][2]))))))) ? V495[1][2][1] : [shen_type_cons, [shen_type_symbol, "cond"], V495]);
}
shen_cond_form;

function shen_encode_choices(V498) {
  if (V498 == undefined) return shen_encode_choices;
  return (function lambda1427(V499) {return (V499 == undefined) ? lambda1427 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V498))) ? [] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V498[1][1]);}) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_is_type_js(V498[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V498[1][2][1][1]);}) && (shen_is_type_js(V498[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V498[1][2][1][2][2])) && ((shen_empty$question$_js(V498[1][2][2])) && (shen_empty$question$_js(V498[2])))))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V498[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_cons, [shen_type_symbol, "shen_sys_error"], [shen_type_cons, V499, []]] : [shen_type_cons, [shen_type_symbol, "shen_f$_error"], [shen_type_cons, V499, []]]), [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]], []] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V498[1][1]);}) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_is_type_js(V498[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V498[1][2][1][1]);}) && (shen_is_type_js(V498[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V498[1][2][1][2][2])) && (shen_empty$question$_js(V498[1][2][2]))))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V498[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cond_form), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V498[2]), V499)), [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]], []] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_is_type_js(V498[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V498[1][2][1][1]);}) && (shen_is_type_js(V498[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V498[1][2][1][2][2])) && (shen_empty$question$_js(V498[1][2][2])))))))))) ? [shen_type_cons, [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Freeze"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cond_form), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V498[2]), V499)), []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V498[1][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V498[1][2][1][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Freeze"], []]], [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Freeze"], []]], []]]]], []]]]], []]], []] : (((shen_is_type_js(V498, shen_type_cons) && (shen_is_type_js(V498[1], shen_type_cons) && (shen_is_type_js(V498[1][2], shen_type_cons) && (shen_empty$question$_js(V498[1][2][2])))))) ? [shen_type_cons, V498[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_encode_choices), V498[2]), V499)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_encode_choices"])))))));});});
}
shen_encode_choices;

function shen_case_form(V504) {
  if (V504 == undefined) return shen_case_form;
  return (function lambda1428(V505) {return (V505 == undefined) ? lambda1428 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V504))) ? [shen_type_cons, V505, []] : (((shen_is_type_js(V504, shen_type_cons) && (shen_is_type_js(V504[1], shen_type_cons) && (shen_is_type_js(V504[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V504[1][1][1]);}) && ((shen_empty$question$_js(V504[1][1][2])) && (shen_is_type_js(V504[1][2], shen_type_cons) && (shen_is_type_js(V504[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_choicepoint$excl$"], V504[1][2][1][1]);}) && (shen_is_type_js(V504[1][2][1][2], shen_type_cons) && ((shen_empty$question$_js(V504[1][2][1][2][2])) && (shen_empty$question$_js(V504[1][2][2]))))))))))))) ? [shen_type_cons, [shen_type_cons, true, V504[1][2]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V504[2]), V505)] : (((shen_is_type_js(V504, shen_type_cons) && (shen_is_type_js(V504[1], shen_type_cons) && (shen_is_type_js(V504[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V504[1][1][1]);}) && ((shen_empty$question$_js(V504[1][1][2])) && (shen_is_type_js(V504[1][2], shen_type_cons) && (shen_empty$question$_js(V504[1][2][2]))))))))) ? [shen_type_cons, [shen_type_cons, true, V504[1][2]], []] : (((shen_is_type_js(V504, shen_type_cons) && (shen_is_type_js(V504[1], shen_type_cons) && (shen_is_type_js(V504[1][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tests"], V504[1][1][1]);}) && (shen_is_type_js(V504[1][2], shen_type_cons) && (shen_empty$question$_js(V504[1][2][2])))))))) ? [shen_type_cons, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_embed_and), V504[1][1][2]), V504[1][2]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_case_form), V504[2]), V505)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_case_form"]))))));});});
}
shen_case_form;

function shen_embed_and(V506) {
  if (V506 == undefined) return shen_embed_and;
  return (((shen_is_type_js(V506, shen_type_cons) && (shen_empty$question$_js(V506[2])))) ? V506[1] : ((shen_is_type_js(V506, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, V506[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_embed_and), V506[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_embed_and"]))));
}
shen_embed_and;

function shen_err_condition(V507) {
  if (V507 == undefined) return shen_err_condition;
  return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"])) ? [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_sys_error"], [shen_type_cons, V507, []]], []]] : [shen_type_cons, true, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_f$_error"], [shen_type_cons, V507, []]], []]]);
}
shen_err_condition;

function shen_sys_error(V508) {
  if (V508 == undefined) return shen_sys_error;
  return (shen_tail_call(shen_interror, "system function ~A: unexpected argument~%")([shen_tuple, V508, []]));
}
shen_sys_error;



//## FILE js/sys.js

;

function shen_eval(V629) {
  if (V629 == undefined) return shen_eval;
  return ((function(Macroexpand) {return new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(shen_packaged$question$), Macroexpand)) ? (shen_tail_call(shen_map, (function lambda1592(V631) {return (V631 == undefined) ? lambda1592 : new Shen_tco_obj(function() {return (shen_eval_without_macros(V631));});}))(shen_tail_call(shen_get_fn_js(shen_package_contents), Macroexpand))) : (shen_eval_without_macros(Macroexpand)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_walk), (function lambda1591(V630) {return (V630 == undefined) ? lambda1591 : new Shen_tco_obj(function() {return (shen_macroexpand(V630));});})), V629)))
;
}
shen_eval;

function shen_packaged$question$(V638) {
  if (V638 == undefined) return shen_packaged$question$;
  return (((shen_is_type_js(V638, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V638[1]);}) && (shen_is_type_js(V638[2], shen_type_cons) && shen_is_type_js(V638[2][2], shen_type_cons))))) ? true : false);
}
shen_packaged$question$;

function shen_external(V639) {
  if (V639 == undefined) return shen_external;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V639), [shen_type_symbol, "shen_external_symbols"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "package ~A has not been used.~"), []);});});
}
shen_external;

function shen_package_contents(V642) {
  if (V642 == undefined) return shen_package_contents;
  return (((shen_is_type_js(V642, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V642[1]);}) && (shen_is_type_js(V642[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "null"], V642[2][1]);}) && shen_is_type_js(V642[2][2], shen_type_cons)))))) ? V642[2][2][2] : (((shen_is_type_js(V642, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V642[1]);}) && (shen_is_type_js(V642[2], shen_type_cons) && shen_is_type_js(V642[2][2], shen_type_cons))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_packageh), V642[2][1]), V642[2][2][1])([shen_type_symbol, "Code"])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_package_contents"]))));
}
shen_package_contents;

function shen_walk(V643) {
  if (V643 == undefined) return shen_walk;
  return (function lambda1594(V644) {return (V644 == undefined) ? lambda1594 : new Shen_tco_obj(function() {return ((shen_is_type_js(V644, shen_type_cons)) ? (shen_get_fn_js(V643)(shen_tail_call(shen_tail_call(shen_map, (function lambda1593(Z) {return (Z == undefined) ? lambda1593 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_walk), V643)(Z));});})), V644))) : (shen_get_fn_js(V643)(V644)));});});
}
shen_walk;

function shen_compile(V645) {
  if (V645 == undefined) return shen_compile;
  return (function lambda1596(V646) {return (V646 == undefined) ? lambda1596 : new Shen_tco_obj(function() {return (function lambda1595(V647) {return (V647 == undefined) ? lambda1595 : new Shen_tco_obj(function() {return ((function(O) {return new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, O);}) || (!(shen_empty$question$_js(shen_tail_call(shen_fst, O)))))) ? (shen_tail_call(shen_get_fn_js(shen_compile_error), O)(V647)) : (shen_snd(O)));});})(shen_tail_call(shen_get_fn_js(V645), [shen_tuple, V646, []])))
;});});});});
}
shen_compile;

function shen_compile_error(V660) {
  if (V660 == undefined) return shen_compile_error;
  return (function lambda1597(V661) {return (V661 == undefined) ? lambda1597 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V661))) ? shen_fail_obj : (((shen_is_type_js(V660, shen_tuple) && shen_is_type_js(shen_tail_call(shen_fst, V660), shen_type_cons))) ? (shen_get_fn_js(V661)(shen_tail_call(shen_fst, V660))) : (shen_tail_call(shen_interror, "syntax error~%")([]))));});});
}
shen_compile_error;

function shen_$lt$e$gt$(V666) {
  if (V666 == undefined) return shen_$lt$e$gt$;
  return ((shen_is_type_js(V666, shen_tuple)) ? [shen_tuple, shen_tail_call(shen_fst, V666), []] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "$lt$e$gt$"])));
}
shen_$lt$e$gt$;

function shen_fail_if(V667) {
  if (V667 == undefined) return shen_fail_if;
  return (function lambda1598(V668) {return (V668 == undefined) ? lambda1598 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(V667), V668)) ? shen_fail_obj : V668);});});
}
shen_fail_if;

function shen_$at$s(V669) {
  if (V669 == undefined) return shen_$at$s;
  return (function lambda1599(V670) {return (V670 == undefined) ? lambda1599 : new Shen_tco_obj(function() {return (V669 + V670);});});
}
shen_$at$s;

function shen_tc$question$(V675) {
  if (V675 == undefined) return shen_tc$question$;
  return (shen_value([shen_type_symbol, "shen_$asterisk$tc$asterisk$"]));
}
shen_tc$question$;

function shen_ps(V676) {
  if (V676 == undefined) return shen_ps;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V676), [shen_type_symbol, "shen_source"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "~A not found.~%"), [shen_tuple, V676, []]);});});
}
shen_ps;

function shen_explode(V677) {
  if (V677 == undefined) return shen_explode;
  return (((typeof(V677) == 'string')) ? (shen_get_fn_js(shen_explode_string)(V677)) : (shen_explode(shen_tail_call(shen_tail_call(shen_intmake_string, "~A"), [shen_tuple, V677, []]))));
}
shen_explode;

function shen_explode_string(V678) {
  if (V678 == undefined) return shen_explode_string;
  return ((shen_tail_call(function() {return shen_equal$question$_js("", V678);})) ? [] : ((function(S) {return new Shen_tco_obj(function() {return ((function(Ss) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Ss, [shen_type_symbol, "shen_eos"]);})) ? [] : [shen_type_cons, S, shen_tail_call(shen_get_fn_js(shen_explode_string), Ss)]);});})(shen_tail_call(shen_tlstr, V678)))
;});})(V678[0]))
);
}
shen_explode_string;

function shen_stinput(V683) {
  if (V683 == undefined) return shen_stinput;
  return (shen_value([shen_type_symbol, "$asterisk$stinput$asterisk$"]));
}
shen_stinput;

function shen_$plus$vector$question$(V684) {
  if (V684 == undefined) return shen_$plus$vector$question$;
  return (shen_absvector$question$_js(V684) && (shen_absvector_ref_js(V684, 0) > 0));
}
shen_$plus$vector$question$;


function shen_fillvector(V688) {
  if (V688 == undefined) return shen_fillvector;
  return (function lambda1602(V689) {return (V689 == undefined) ? lambda1602 : new Shen_tco_obj(function() {return (function lambda1601(V690) {return (V690 == undefined) ? lambda1601 : new Shen_tco_obj(function() {return (function lambda1600(V691) {return (V691 == undefined) ? lambda1600 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V690, V689);})) ? V688 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fillvector), shen_absvector_set_js(V688, V689, V691)), (1 + V689)), V690)(V691)));});});});});});});
}
shen_fillvector;


function shen_vector_$gt$(V694) {
  if (V694 == undefined) return shen_vector_$gt$;
  return (function lambda1604(V695) {return (V695 == undefined) ? lambda1604 : new Shen_tco_obj(function() {return (function lambda1603(V696) {return (V696 == undefined) ? lambda1603 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V695, 0);})) ? (shen_tail_call(shen_interror, "cannot access 0th element of a vector~%")([])) : shen_absvector_set_js(V694, V695, V696));});});});});
}
shen_vector_$gt$;

function shen_$lt$_vector(V697) {
  if (V697 == undefined) return shen_$lt$_vector;
  return (function lambda1605(V698) {return (V698 == undefined) ? lambda1605 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V698, 0);})) ? (shen_tail_call(shen_interror, "cannot access 0th element of a vector~%")([])) : ((function(VectorElement) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(VectorElement, shen_fail_obj);})) ? (shen_tail_call(shen_interror, "vector element not found~%")([])) : VectorElement);});})(shen_absvector_ref_js(V697, V698)))
);});});
}
shen_$lt$_vector;

function shen_posint$question$(V699) {
  if (V699 == undefined) return shen_posint$question$;
  return (shen_tail_call(shen_integer$question$, V699) && (V699 >= 0));
}
shen_posint$question$;

function shen_limit(V700) {
  if (V700 == undefined) return shen_limit;
  return shen_absvector_ref_js(V700, 0);
}
shen_limit;


function shen_variable$question$(V702) {
  if (V702 == undefined) return shen_variable$question$;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call((function(String) {return new Shen_tco_obj(function() {return shen_tail_call((function(Unit) {return new Shen_tco_obj(function() {return shen_tail_call(shen_tail_call(shen_element$question$, Unit), [shen_type_cons, "A", [shen_type_cons, "B", [shen_type_cons, "C", [shen_type_cons, "D", [shen_type_cons, "E", [shen_type_cons, "F", [shen_type_cons, "G", [shen_type_cons, "H", [shen_type_cons, "I", [shen_type_cons, "J", [shen_type_cons, "K", [shen_type_cons, "L", [shen_type_cons, "M", [shen_type_cons, "N", [shen_type_cons, "O", [shen_type_cons, "P", [shen_type_cons, "Q", [shen_type_cons, "R", [shen_type_cons, "S", [shen_type_cons, "T", [shen_type_cons, "U", [shen_type_cons, "V", [shen_type_cons, "W", [shen_type_cons, "X", [shen_type_cons, "Y", [shen_type_cons, "Z", []]]]]]]]]]]]]]]]]]]]]]]]]]]);});}), String[0])
;});}), shen_tail_call(shen_str, V702))
;}, function(E) {return false;});});
}
shen_variable$question$;

function shen_gensym(V703) {
  if (V703 == undefined) return shen_gensym;
  return (shen_tail_call(shen_concat, V703)((shen_globals[[shen_type_symbol, "shen_$asterisk$gensym$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$gensym$asterisk$"])))));
}
shen_gensym;

function shen_concat(V704) {
  if (V704 == undefined) return shen_concat;
  return (function lambda1606(V705) {return (V705 == undefined) ? lambda1606 : new Shen_tco_obj(function() {return shen_intern_js((shen_tail_call(shen_str, V704) + shen_tail_call(shen_str, V705)));});});
}
shen_concat;


function shen_fst(V708) {
  if (V708 == undefined) return shen_fst;
  return shen_absvector_ref_js(V708, 1);
}
shen_fst;

function shen_snd(V709) {
  if (V709 == undefined) return shen_snd;
  return shen_absvector_ref_js(V709, 2);
}
shen_snd;

function shen_tuple$question$(V710) {
  if (V710 == undefined) return shen_tuple$question$;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return (shen_absvector$question$_js(V710) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tuple"], shen_absvector_ref_js(V710, 0));}));}, function(E) {return false;});});
}
shen_tuple$question$;

function shen_append(V711) {
  if (V711 == undefined) return shen_append;
  return (function lambda1607(V712) {return (V712 == undefined) ? lambda1607 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V711))) ? V712 : ((shen_is_type_js(V711, shen_type_cons)) ? [shen_type_cons, V711[1], shen_tail_call(shen_tail_call(shen_append, V711[2]), V712)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "append"]))));});});
}
shen_append;

function shen_$at$v(V713) {
  if (V713 == undefined) return shen_$at$v;
  return (function lambda1608(V714) {return (V714 == undefined) ? lambda1608 : new Shen_tco_obj(function() {return ((function(Limit) {return new Shen_tco_obj(function() {return ((function(NewVector) {return new Shen_tco_obj(function() {return ((function(X$plus$NewVector) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Limit, 0);})) ? X$plus$NewVector : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_$at$v_help), V714), 1), Limit)(X$plus$NewVector)));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_vector_$gt$, NewVector), 1), V713)))
;});})(shen_tail_call(shen_vector, (Limit + 1))))
;});})(shen_tail_call(shen_limit, V714)))
;});});
}
shen_$at$v;

function shen_$at$v_help(V715) {
  if (V715 == undefined) return shen_$at$v_help;
  return (function lambda1611(V716) {return (V716 == undefined) ? lambda1611 : new Shen_tco_obj(function() {return (function lambda1610(V717) {return (V717 == undefined) ? lambda1610 : new Shen_tco_obj(function() {return (function lambda1609(V718) {return (V718 == undefined) ? lambda1609 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V717, V716);})) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V715), V718), V717)((V717 + 1))) : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_$at$v_help), V715), (V716 + 1)), V717)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V715), V718), V716), (V716 + 1)))));});});});});});});
}
shen_$at$v_help;

function shen_copyfromvector(V445) {
  if (V445 == undefined) return shen_copyfromvector;
  return (function lambda1614(V446) {return (V446 == undefined) ? lambda1614 : new Shen_tco_obj(function() {return (function lambda1613(V447) {return (V447 == undefined) ? lambda1613 : new Shen_tco_obj(function() {return (function lambda1612(V448) {return (V448 == undefined) ? lambda1612 : new Shen_tco_obj(function() {return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_vector_$gt$, V446), V448), shen_tail_call(shen_tail_call(shen_$lt$_vector, V445), V447));}, function(E) {return V446;});});});});});});});});
}
shen_copyfromvector;

function shen_hdv(V724) {
  if (V724 == undefined) return shen_hdv;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_$lt$_vector, V724), 1);}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "hdv needs a non-empty vector as an argument; not ~S~%"), [shen_tuple, V724, []]);});});
}
shen_hdv;

function shen_tlv(V725) {
  if (V725 == undefined) return shen_tlv;
  return ((function(Limit) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Limit, 0);})) ? (shen_tail_call(shen_interror, "cannot take the tail of the empty vector~%")([])) : ((shen_tail_call(function() {return shen_equal$question$_js(Limit, 1);})) ? (shen_vector(0)) : ((function(NewVector) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_tlv_help), V725), 2), Limit)(shen_tail_call(shen_vector, (Limit - 1))));});})(shen_tail_call(shen_vector, (Limit - 1))))
));});})(shen_tail_call(shen_limit, V725)))
;
}
shen_tlv;

function shen_tlv_help(V726) {
  if (V726 == undefined) return shen_tlv_help;
  return (function lambda1617(V727) {return (V727 == undefined) ? lambda1617 : new Shen_tco_obj(function() {return (function lambda1616(V728) {return (V728 == undefined) ? lambda1616 : new Shen_tco_obj(function() {return (function lambda1615(V729) {return (V729 == undefined) ? lambda1615 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V728, V727);})) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V726), V729), V728)((V728 - 1))) : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_tlv_help), V726), (V727 + 1)), V728)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V726), V729), V727), (V727 - 1)))));});});});});});});
}
shen_tlv_help;

function shen_assoc(V739) {
  if (V739 == undefined) return shen_assoc;
  return (function lambda1618(V740) {return (V740 == undefined) ? lambda1618 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V740))) ? [] : (((shen_is_type_js(V740, shen_type_cons) && (shen_is_type_js(V740[1], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V740[1][1], V739);})))) ? V740[1] : ((shen_is_type_js(V740, shen_type_cons)) ? (shen_tail_call(shen_assoc, V739)(V740[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "assoc"])))));});});
}
shen_assoc;

function shen_boolean$question$(V746) {
  if (V746 == undefined) return shen_boolean$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js(true, V746);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(false, V746);})) ? true : false));
}
shen_boolean$question$;

function shen_nl(V747) {
  if (V747 == undefined) return shen_nl;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V747);})) ? 0 : (shen_tail_call(shen_tail_call(shen_intoutput, "~%"), []),
  (shen_nl((V747 - 1)))));
}
shen_nl;

function shen_difference(V750) {
  if (V750 == undefined) return shen_difference;
  return (function lambda1619(V751) {return (V751 == undefined) ? lambda1619 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V750))) ? [] : ((shen_is_type_js(V750, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_element$question$, V750[1]), V751)) ? (shen_tail_call(shen_difference, V750[2])(V751)) : [shen_type_cons, V750[1], shen_tail_call(shen_tail_call(shen_difference, V750[2]), V751)]) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "difference"]))));});});
}
shen_difference;

function shen_do(V752) {
  if (V752 == undefined) return shen_do;
  return (function lambda1620(V753) {return (V753 == undefined) ? lambda1620 : new Shen_tco_obj(function() {return V753;});});
}
shen_do;

function shen_element$question$(V762) {
  if (V762 == undefined) return shen_element$question$;
  return (function lambda1621(V763) {return (V763 == undefined) ? lambda1621 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V763))) ? false : (((shen_is_type_js(V763, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V763[1], V762);}))) ? true : ((shen_is_type_js(V763, shen_type_cons)) ? (shen_tail_call(shen_element$question$, V762)(V763[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "element$question$"])))));});});
}
shen_element$question$;


function shen_fix(V770) {
  if (V770 == undefined) return shen_fix;
  return (function lambda1622(V771) {return (V771 == undefined) ? lambda1622 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fix_help), V770), V771)(shen_tail_call(shen_get_fn_js(V770), V771)));});});
}
shen_fix;

function shen_fix_help(V778) {
  if (V778 == undefined) return shen_fix_help;
  return (function lambda1624(V779) {return (V779 == undefined) ? lambda1624 : new Shen_tco_obj(function() {return (function lambda1623(V780) {return (V780 == undefined) ? lambda1623 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V780, V779);})) ? V780 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fix_help), V778), V780)(shen_tail_call(shen_get_fn_js(V778), V780))));});});});});
}
shen_fix_help;

function shen_put(V782) {
  if (V782 == undefined) return shen_put;
  return (function lambda1627(V783) {return (V783 == undefined) ? lambda1627 : new Shen_tco_obj(function() {return (function lambda1626(V784) {return (V784 == undefined) ? lambda1626 : new Shen_tco_obj(function() {return (function lambda1625(V785) {return (V785 == undefined) ? lambda1625 : new Shen_tco_obj(function() {return ((function(N) {return new Shen_tco_obj(function() {return ((function(Entry) {return new Shen_tco_obj(function() {return ((function(Change) {return new Shen_tco_obj(function() {return V784;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_vector_$gt$, V785), N), shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_change_pointer_value), V782), V783), V784), Entry))))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_$lt$_vector, V785), N);}, function(E) {return [];})))
;});})(shen_tail_call(shen_tail_call(shen_hash, V782), shen_tail_call(shen_limit, V785))))
;});});});});});});
}
shen_put;

function shen_change_pointer_value(V788) {
  if (V788 == undefined) return shen_change_pointer_value;
  return (function lambda1630(V789) {return (V789 == undefined) ? lambda1630 : new Shen_tco_obj(function() {return (function lambda1629(V790) {return (V790 == undefined) ? lambda1629 : new Shen_tco_obj(function() {return (function lambda1628(V791) {return (V791 == undefined) ? lambda1628 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V791))) ? [shen_type_cons, [shen_type_cons, [shen_type_cons, V788, [shen_type_cons, V789, []]], V790], []] : (((shen_is_type_js(V791, shen_type_cons) && (shen_is_type_js(V791[1], shen_type_cons) && (shen_is_type_js(V791[1][1], shen_type_cons) && (shen_is_type_js(V791[1][1][2], shen_type_cons) && ((shen_empty$question$_js(V791[1][1][2][2])) && (shen_tail_call(function() {return shen_equal$question$_js(V791[1][1][2][1], V789);}) && shen_tail_call(function() {return shen_equal$question$_js(V791[1][1][1], V788);})))))))) ? [shen_type_cons, [shen_type_cons, V791[1][1], V790], V791[2]] : ((shen_is_type_js(V791, shen_type_cons)) ? [shen_type_cons, V791[1], shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_change_pointer_value), V788), V789), V790), V791[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_change_pointer_value"])))));});});});});});});
}
shen_change_pointer_value;

function shen_get(V794) {
  if (V794 == undefined) return shen_get;
  return (function lambda1632(V795) {return (V795 == undefined) ? lambda1632 : new Shen_tco_obj(function() {return (function lambda1631(V796) {return (V796 == undefined) ? lambda1631 : new Shen_tco_obj(function() {return ((function(N) {return new Shen_tco_obj(function() {return ((function(Entry) {return new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(Result))) ? (shen_tail_call(shen_interror, "value not found~%")([])) : Result[2]);});})(shen_tail_call(shen_tail_call(shen_assoc, [shen_type_cons, V794, [shen_type_cons, V795, []]]), Entry)))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_$lt$_vector, V796), N);}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "pointer not found~%"), []);})))
;});})(shen_tail_call(shen_tail_call(shen_hash, V794), shen_tail_call(shen_limit, V796))))
;});});});});
}
shen_get;

function shen_hash(V797) {
  if (V797 == undefined) return shen_hash;
  return (function lambda1634(V798) {return (V798 == undefined) ? lambda1634 : new Shen_tco_obj(function() {return ((function(Hash) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, Hash);})) ? 1 : Hash);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mod), shen_tail_call(shen_sum, shen_tail_call(shen_tail_call(shen_map, (function lambda1633(V799) {return (V799 == undefined) ? lambda1633 : new Shen_tco_obj(function() {return (shen_string_$gt$n(V799));});})), shen_tail_call(shen_explode, V797)))), V798)))
;});});
}
shen_hash;

function shen_mod(V800) {
  if (V800 == undefined) return shen_mod;
  return (function lambda1635(V801) {return (V801 == undefined) ? lambda1635 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_modh), V800)(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_multiples), V800), [shen_type_cons, V801, []])));});});
}
shen_mod;

function shen_multiples(V802) {
  if (V802 == undefined) return shen_multiples;
  return (function lambda1636(V803) {return (V803 == undefined) ? lambda1636 : new Shen_tco_obj(function() {return (((shen_is_type_js(V803, shen_type_cons) && (V803[1] > V802))) ? V803[2] : ((shen_is_type_js(V803, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_multiples), V802)([shen_type_cons, (2 * V803[1]), V803])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_multiples"]))));});});
}
shen_multiples;

function shen_modh(V806) {
  if (V806 == undefined) return shen_modh;
  return (function lambda1637(V807) {return (V807 == undefined) ? lambda1637 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V806);})) ? 0 : (((shen_empty$question$_js(V807))) ? V806 : (((shen_is_type_js(V807, shen_type_cons) && (V807[1] > V806))) ? (((shen_empty$question$_js(V807[2]))) ? V806 : (shen_tail_call(shen_get_fn_js(shen_modh), V806)(V807[2]))) : ((shen_is_type_js(V807, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_modh), (V806 - V807[1]))(V807)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_modh"]))))));});});
}
shen_modh;

function shen_sum(V808) {
  if (V808 == undefined) return shen_sum;
  return (((shen_empty$question$_js(V808))) ? 0 : ((shen_is_type_js(V808, shen_type_cons)) ? (V808[1] + shen_tail_call(shen_sum, V808[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "sum"]))));
}
shen_sum;

function shen_head(V815) {
  if (V815 == undefined) return shen_head;
  return ((shen_is_type_js(V815, shen_type_cons)) ? V815[1] : (shen_tail_call(shen_interror, "head expects a non-empty list")([])));
}
shen_head;

function shen_tail(V822) {
  if (V822 == undefined) return shen_tail;
  return ((shen_is_type_js(V822, shen_type_cons)) ? V822[2] : (shen_tail_call(shen_interror, "tail expects a non-empty list")([])));
}
shen_tail;

function shen_hdstr(V823) {
  if (V823 == undefined) return shen_hdstr;
  return V823[0];
}
shen_hdstr;

function shen_intersection(V826) {
  if (V826 == undefined) return shen_intersection;
  return (function lambda1638(V827) {return (V827 == undefined) ? lambda1638 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V826))) ? [] : ((shen_is_type_js(V826, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_element$question$, V826[1]), V827)) ? [shen_type_cons, V826[1], shen_tail_call(shen_tail_call(shen_intersection, V826[2]), V827)] : (shen_tail_call(shen_intersection, V826[2])(V827))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "intersection"]))));});});
}
shen_intersection;

function shen_reverse(V828) {
  if (V828 == undefined) return shen_reverse;
  return (shen_tail_call(shen_get_fn_js(shen_reverse$_help), V828)([]));
}
shen_reverse;

function shen_reverse$_help(V829) {
  if (V829 == undefined) return shen_reverse$_help;
  return (function lambda1639(V830) {return (V830 == undefined) ? lambda1639 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V829))) ? V830 : ((shen_is_type_js(V829, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_reverse$_help), V829[2])([shen_type_cons, V829[1], V830])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_reverse$_help"]))));});});
}
shen_reverse$_help;

function shen_union(V831) {
  if (V831 == undefined) return shen_union;
  return (function lambda1640(V832) {return (V832 == undefined) ? lambda1640 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V831))) ? V832 : ((shen_is_type_js(V831, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_element$question$, V831[1]), V832)) ? (shen_tail_call(shen_union, V831[2])(V832)) : [shen_type_cons, V831[1], shen_tail_call(shen_tail_call(shen_union, V831[2]), V832)]) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "union"]))));});});
}
shen_union;

function shen_y_or_n$question$(V833) {
  if (V833 == undefined) return shen_y_or_n$question$;
  return ((function(Message) {return new Shen_tco_obj(function() {return ((function(Input) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("y", Input);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js("n", Input);})) ? false : (shen_tail_call(shen_tail_call(shen_intoutput, "please answer y or n~%"), []),
  (shen_y_or_n$question$(V833)))));});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~A"), [shen_tuple, shen_tail_call(shen_input), []])))
;});})(shen_tail_call(shen_tail_call(shen_intoutput, "~A (y/n) "), [shen_tuple, V833, []])))
;
}
shen_y_or_n$question$;


function shen_subst(V843) {
  if (V843 == undefined) return shen_subst;
  return (function lambda1642(V844) {return (V844 == undefined) ? lambda1642 : new Shen_tco_obj(function() {return (function lambda1641(V845) {return (V845 == undefined) ? lambda1641 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V845, V844);})) ? V843 : ((shen_is_type_js(V845, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V843), V844), V845[1]), shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V843), V844), V845[2])] : V845));});});});});
}
shen_subst;

function shen_cd(V847) {
  if (V847 == undefined) return shen_cd;
  return (shen_globals[[shen_type_symbol, "$asterisk$home_directory$asterisk$"][1]] = ((shen_tail_call(function() {return shen_equal$question$_js(V847, "");})) ? "" : shen_tail_call(shen_tail_call(shen_intmake_string, "~A/"), [shen_tuple, V847, []])));
}
shen_cd;

function shen_map(V850) {
  if (V850 == undefined) return shen_map;
  return (function lambda1643(V851) {return (V851 == undefined) ? lambda1643 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V851))) ? [] : ((shen_is_type_js(V851, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(V850), V851[1]), shen_tail_call(shen_tail_call(shen_map, V850), V851[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "map"]))));});});
}
shen_map;

function shen_length(V852) {
  if (V852 == undefined) return shen_length;
  return (shen_tail_call(shen_get_fn_js(shen_length_h), V852)(0));
}
shen_length;

function shen_length_h(V853) {
  if (V853 == undefined) return shen_length_h;
  return (function lambda1644(V854) {return (V854 == undefined) ? lambda1644 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V853))) ? V854 : (shen_tail_call(shen_get_fn_js(shen_length_h), V853[2])((V854 + 1))));});});
}
shen_length_h;

function shen_occurrences(V863) {
  if (V863 == undefined) return shen_occurrences;
  return (function lambda1645(V864) {return (V864 == undefined) ? lambda1645 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V864, V863);})) ? 1 : ((shen_is_type_js(V864, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_occurrences, V863), V864[1]) + shen_tail_call(shen_tail_call(shen_occurrences, V863), V864[2])) : 0));});});
}
shen_occurrences;

function shen_nth(V872) {
  if (V872 == undefined) return shen_nth;
  return (function lambda1646(V873) {return (V873 == undefined) ? lambda1646 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(1, V872);}) && shen_is_type_js(V873, shen_type_cons))) ? V873[1] : ((shen_is_type_js(V873, shen_type_cons)) ? (shen_tail_call(shen_nth, (V872 - 1))(V873[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "nth"]))));});});
}
shen_nth;

function shen_integer$question$(V874) {
  if (V874 == undefined) return shen_integer$question$;
  return ((typeof(V874) == 'number') && shen_tail_call((function(Abs) {return new Shen_tco_obj(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_integer_test$question$), Abs), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_magless), Abs), 1));});}), shen_tail_call(shen_get_fn_js(shen_abs), V874))
);
}
shen_integer$question$;

function shen_abs(V875) {
  if (V875 == undefined) return shen_abs;
  return (((V875 > 0)) ? V875 : (0 - V875));
}
shen_abs;

function shen_magless(V876) {
  if (V876 == undefined) return shen_magless;
  return (function lambda1647(V877) {return (V877 == undefined) ? lambda1647 : new Shen_tco_obj(function() {return ((function(Nx2) {return new Shen_tco_obj(function() {return (((Nx2 > V876)) ? V877 : (shen_tail_call(shen_get_fn_js(shen_magless), V876)(Nx2)));});})((V877 * 2)))
;});});
}
shen_magless;

function shen_integer_test$question$(V881) {
  if (V881 == undefined) return shen_integer_test$question$;
  return (function lambda1648(V882) {return (V882 == undefined) ? lambda1648 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V881);})) ? true : (((1 > V881)) ? false : ((function(Abs_N) {return new Shen_tco_obj(function() {return (((0 > Abs_N)) ? (shen_integer$question$(V881)) : (shen_tail_call(shen_get_fn_js(shen_integer_test$question$), Abs_N)(V882)));});})((V881 - V882)))
));});});
}
shen_integer_test$question$;

function shen_mapcan(V885) {
  if (V885 == undefined) return shen_mapcan;
  return (function lambda1649(V886) {return (V886 == undefined) ? lambda1649 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V886))) ? [] : ((shen_is_type_js(V886, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(V885), V886[1]))(shen_tail_call(shen_tail_call(shen_mapcan, V885), V886[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "mapcan"]))));});});
}
shen_mapcan;

function shen_read_file_as_bytelist(V887) {
  if (V887 == undefined) return shen_read_file_as_bytelist;
  return ((function(Stream) {return new Shen_tco_obj(function() {return ((function(Byte) {return new Shen_tco_obj(function() {return ((function(Bytes) {return new Shen_tco_obj(function() {return ((function(Close) {return new Shen_tco_obj(function() {return (shen_reverse(Bytes));});})(shen_tail_call(shen_close, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_read_file_as_bytelist_help), Stream), Byte), [])))
;});})(shen_tail_call(shen_read_byte, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), V887), [shen_type_symbol, "shen_in"])))
;
}
shen_read_file_as_bytelist;

function shen_read_file_as_bytelist_help(V888) {
  if (V888 == undefined) return shen_read_file_as_bytelist_help;
  return (function lambda1651(V889) {return (V889 == undefined) ? lambda1651 : new Shen_tco_obj(function() {return (function lambda1650(V890) {return (V890 == undefined) ? lambda1650 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(-1, V889);})) ? V890 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_read_file_as_bytelist_help), V888), shen_tail_call(shen_read_byte, V888))([shen_type_cons, V889, V890])));});});});});
}
shen_read_file_as_bytelist_help;

function shen_read_file_as_string(V891) {
  if (V891 == undefined) return shen_read_file_as_string;
  return ((function(Stream) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rfas_h), Stream), shen_tail_call(shen_read_byte, Stream))(""));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), V891), [shen_type_symbol, "shen_in"])))
;
}
shen_read_file_as_string;

function shen_rfas_h(V892) {
  if (V892 == undefined) return shen_rfas_h;
  return (function lambda1653(V893) {return (V893 == undefined) ? lambda1653 : new Shen_tco_obj(function() {return (function lambda1652(V894) {return (V894 == undefined) ? lambda1652 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(-1, V893);})) ? (shen_tail_call(shen_close, V892),
  V894) : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rfas_h), V892), shen_tail_call(shen_read_byte, V892))((V894 + shen_tail_call(shen_n_$gt$string, V893)))));});});});});
}
shen_rfas_h;

function shen_$eq$$eq$(V903) {
  if (V903 == undefined) return shen_$eq$$eq$;
  return (function lambda1654(V904) {return (V904 == undefined) ? lambda1654 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V904, V903);})) ? true : false);});});
}
shen_$eq$$eq$;

function shen_abort() {return (shen_simple_error(""));}
shen_abort;

function shen_read() {return shen_tail_call(shen_lineread)[1];}
shen_read;

function shen_input() {return (shen_eval(shen_tail_call(shen_read)));}
shen_input;

function shen_input$plus$(V910) {
  if (V910 == undefined) return shen_input$plus$;
  return (function lambda1655(V911) {return (V911 == undefined) ? lambda1655 : new Shen_tco_obj(function() {return ((function(Input) {return new Shen_tco_obj(function() {return ((function(Check) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, Check);})) ? (shen_tail_call(shen_tail_call(shen_intoutput, "input is not of type ~S: please re-enter "), [shen_tuple, V911, []]),
  (shen_tail_call(shen_input$plus$, [shen_type_symbol, "$colon$"])(V911))) : (shen_eval(Input)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_typecheck), Input), V911)))
;});})(shen_tail_call(shen_read)))
;});});
}
shen_input$plus$;

function shen_bound$question$(V912) {
  if (V912 == undefined) return shen_bound$question$;
  return (shen_is_type_js(V912, shen_type_symbol) && shen_tail_call((function(Val) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Val, [shen_type_symbol, "shen_this_symbol_is_unbound"]);})) ? false : true);});}), trap_error_js(function() {return shen_tail_call(shen_value, V912);}, function(E) {return [shen_type_symbol, "shen_this_symbol_is_unbound"];}))
);
}
shen_bound$question$;

function shen_string_$gt$bytes(V913) {
  if (V913 == undefined) return shen_string_$gt$bytes;
  return ((shen_tail_call(function() {return shen_equal$question$_js("", V913);})) ? [] : [shen_type_cons, shen_tail_call(shen_string_$gt$n, V913[0]), shen_tail_call(shen_get_fn_js(shen_string_$gt$bytes), shen_tail_call(shen_tlstr, V913))]);
}
shen_string_$gt$bytes;

function shen_maxinferences(V914) {
  if (V914 == undefined) return shen_maxinferences;
  return (shen_globals[[shen_type_symbol, "shen_$asterisk$maxinferences$asterisk$"][1]] = V914);
}
shen_maxinferences;

function shen_inferences(V919) {
  if (V919 == undefined) return shen_inferences;
  return (shen_value([shen_type_symbol, "shen_$asterisk$infs$asterisk$"]));
}
shen_inferences;

function shen_hush(V924) {
  if (V924 == undefined) return shen_hush;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V924);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$hush$asterisk$"][1]] = [shen_type_symbol, "shen_hushed"]) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V924);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$hush$asterisk$"][1]] = [shen_type_symbol, "shen_unhushed"]) : (shen_tail_call(shen_interror, "'hush' expects a + or a -~%")([]))));
}
shen_hush;



//## FILE js/sequent.js

;

function shen_datatype_error(V1502) {
  if (V1502 == undefined) return shen_datatype_error;
  return (shen_tail_call(shen_interror, "datatype syntax error here:~%~% ~A~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V1502), []]));
}
shen_datatype_error;

function shen_$lt$datatype_rules$gt$(V1503) {
  if (V1503 == undefined) return shen_$lt$datatype_rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1503))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$datatype_rule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$datatype_rule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$datatype_rules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$datatype_rules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$datatype_rules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$datatype_rule$gt$), shen_tail_call(shen_snd, Parse$_$lt$datatype_rules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$datatype_rules$gt$), Parse$_$lt$datatype_rule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$datatype_rule$gt$), V1503))
))
;
}
shen_$lt$datatype_rules$gt$;

function shen_$lt$datatype_rule$gt$(V1504) {
  if (V1504 == undefined) return shen_$lt$datatype_rule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call((function(Parse$_$lt$doubleunderline$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$doubleunderline$gt$);}))) ? shen_tail_call((function(Parse$_$lt$conclusion$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$conclusion$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$conclusion$gt$)), [shen_tuple, [shen_type_symbol, "shen_double"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premises$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$conclusion$gt$), []]]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$conclusion$gt$), Parse$_$lt$doubleunderline$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$doubleunderline$gt$), Parse$_$lt$premises$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$side_conditions$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), V1504))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call((function(Parse$_$lt$singleunderline$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$singleunderline$gt$);}))) ? shen_tail_call((function(Parse$_$lt$conclusion$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$conclusion$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$conclusion$gt$)), [shen_tuple, [shen_type_symbol, "shen_single"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premises$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$conclusion$gt$), []]]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$conclusion$gt$), Parse$_$lt$singleunderline$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$singleunderline$gt$), Parse$_$lt$premises$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$side_conditions$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), V1504))
))
;
}
shen_$lt$datatype_rule$gt$;

function shen_$lt$side_conditions$gt$(V1505) {
  if (V1505 == undefined) return shen_$lt$side_conditions$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1505))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$side_condition$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_condition$gt$);}))) ? shen_tail_call((function(Parse$_$lt$side_conditions$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$side_conditions$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$side_conditions$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$side_condition$gt$), shen_tail_call(shen_snd, Parse$_$lt$side_conditions$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_conditions$gt$), Parse$_$lt$side_condition$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$side_condition$gt$), V1505))
))
;
}
shen_$lt$side_conditions$gt$;

function shen_$lt$side_condition$gt$(V1506) {
  if (V1506 == undefined) return shen_$lt$side_condition$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1506), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], shen_tail_call(shen_fst, V1506)[1]);}))) ? shen_tail_call((function(Parse$_$lt$variable$question$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$variable$question$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$variable$question$$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$expr$gt$), []]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), Parse$_$lt$variable$question$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$variable$question$$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1506)[2]), shen_tail_call(shen_snd, V1506))))
 : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1506), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], shen_tail_call(shen_fst, V1506)[1]);}))) ? shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$expr$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1506)[2]), shen_tail_call(shen_snd, V1506))))
 : shen_fail_obj)))
;
}
shen_$lt$side_condition$gt$;

function shen_$lt$variable$question$$gt$(V1507) {
  if (V1507 == undefined) return shen_$lt$variable$question$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1507), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1507)[2]), shen_tail_call(shen_snd, V1507)))), (((!shen_tail_call(shen_variable$question$, shen_tail_call(shen_fst, V1507)[1]))) ? shen_fail_obj : shen_tail_call(shen_fst, V1507)[1])) : shen_fail_obj)))
;
}
shen_$lt$variable$question$$gt$;

function shen_$lt$expr$gt$(V1508) {
  if (V1508 == undefined) return shen_$lt$expr$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1508), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1508)[2]), shen_tail_call(shen_snd, V1508)))), (((shen_tail_call(shen_tail_call(shen_element$question$, shen_tail_call(shen_fst, V1508)[1]), [shen_type_cons, [shen_type_symbol, "$gt$$gt$"], [shen_type_cons, [shen_type_symbol, "$sc$"], []]]) || (shen_tail_call(shen_get_fn_js(shen_singleunderline$question$), shen_tail_call(shen_fst, V1508)[1]) || shen_tail_call(shen_get_fn_js(shen_doubleunderline$question$), shen_tail_call(shen_fst, V1508)[1])))) ? shen_fail_obj : shen_tail_call(shen_get_fn_js(shen_remove_bar), shen_tail_call(shen_fst, V1508)[1]))) : shen_fail_obj)))
;
}
shen_$lt$expr$gt$;

function shen_remove_bar(V1509) {
  if (V1509 == undefined) return shen_remove_bar;
  return (((shen_is_type_js(V1509, shen_type_cons) && (shen_is_type_js(V1509[2], shen_type_cons) && (shen_is_type_js(V1509[2][2], shen_type_cons) && ((shen_empty$question$_js(V1509[2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(V1509[2][1], [shen_type_symbol, "bar$excl$"]);})))))) ? [shen_type_cons, V1509[1], V1509[2][2][1]] : ((shen_is_type_js(V1509, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_remove_bar), V1509[1]), shen_tail_call(shen_get_fn_js(shen_remove_bar), V1509[2])] : V1509));
}
shen_remove_bar;

function shen_$lt$premises$gt$(V1510) {
  if (V1510 == undefined) return shen_$lt$premises$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1510))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$premise$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premise$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call((function(Parse$_$lt$premises$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$premises$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$premises$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$premise$gt$), shen_tail_call(shen_snd, Parse$_$lt$premises$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premises$gt$), Parse$_$lt$semicolon_symbol$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$premise$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$premise$gt$), V1510))
))
;
}
shen_$lt$premises$gt$;

function shen_$lt$semicolon_symbol$gt$(V1511) {
  if (V1511 == undefined) return shen_$lt$semicolon_symbol$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1511), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1511)[2]), shen_tail_call(shen_snd, V1511)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V1511)[1], [shen_type_symbol, "$sc$"]);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$semicolon_symbol$gt$;

function shen_$lt$premise$gt$(V1512) {
  if (V1512 == undefined) return shen_$lt$premise$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_tuple, [], shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1512))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$gt$$gt$"], shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_tuple, shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), V1512))
))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1512), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], shen_tail_call(shen_fst, V1512)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1512)[2]), shen_tail_call(shen_snd, V1512)))), [shen_type_symbol, "$excl$"]) : shen_fail_obj)))
;
}
shen_$lt$premise$gt$;

function shen_$lt$conclusion$gt$(V1513) {
  if (V1513 == undefined) return shen_$lt$conclusion$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$semicolon_symbol$gt$)), [shen_tuple, [], shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$formula$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1513))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$gt$$gt$"], shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call((function(Parse$_$lt$semicolon_symbol$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon_symbol$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$semicolon_symbol$gt$)), [shen_tuple, shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon_symbol$gt$), Parse$_$lt$formula$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), V1513))
))
;
}
shen_$lt$conclusion$gt$;

function shen_$lt$formulae$gt$(V1514) {
  if (V1514 == undefined) return shen_$lt$formulae$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1514))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$formula$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1514))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$formula$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formula$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$formula$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_"], shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$formulae$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$formulae$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formulae$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$formula$gt$), shen_tail_call(shen_snd, Parse$_$lt$formulae$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formulae$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$formula$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$formula$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$formula$gt$), V1514))
))
;
}
shen_$lt$formulae$gt$;

function shen_$lt$formula$gt$(V1515) {
  if (V1515 == undefined) return shen_$lt$formula$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V1515))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$expr$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$type$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$type$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$type$gt$)), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$)), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_snd, Parse$_$lt$type$gt$)), []]]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$type$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V1515))
))
;
}
shen_$lt$formula$gt$;

function shen_$lt$colonsymbol$gt$(V1516) {
  if (V1516 == undefined) return shen_$lt$colonsymbol$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1516), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1516)[2]), shen_tail_call(shen_snd, V1516)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V1516)[1], [shen_type_symbol, "$sc$"]);})) ? shen_tail_call(shen_fst, V1516)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$colonsymbol$gt$;

function shen_$lt$type$gt$(V1517) {
  if (V1517 == undefined) return shen_$lt$type$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$expr$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$expr$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$expr$gt$)), shen_tail_call(shen_get_fn_js(shen_curry_type), shen_tail_call(shen_snd, Parse$_$lt$expr$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$expr$gt$), V1517))
))
;
}
shen_$lt$type$gt$;

function shen_$lt$doubleunderline$gt$(V1518) {
  if (V1518 == undefined) return shen_$lt$doubleunderline$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1518), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1518)[2]), shen_tail_call(shen_snd, V1518)))), ((shen_tail_call(shen_get_fn_js(shen_doubleunderline$question$), shen_tail_call(shen_fst, V1518)[1])) ? shen_tail_call(shen_fst, V1518)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$doubleunderline$gt$;

function shen_$lt$singleunderline$gt$(V1519) {
  if (V1519 == undefined) return shen_$lt$singleunderline$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1519), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1519)[2]), shen_tail_call(shen_snd, V1519)))), ((shen_tail_call(shen_get_fn_js(shen_singleunderline$question$), shen_tail_call(shen_fst, V1519)[1])) ? shen_tail_call(shen_fst, V1519)[1] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$singleunderline$gt$;

function shen_singleunderline$question$(V1520) {
  if (V1520 == undefined) return shen_singleunderline$question$;
  return (shen_is_type_js(V1520, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_sh$question$), shen_tail_call(shen_str, V1520)));
}
shen_singleunderline$question$;

function shen_sh$question$(V1521) {
  if (V1521 == undefined) return shen_sh$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("_", V1521);})) ? true : (shen_tail_call(function() {return shen_equal$question$_js(V1521[0], "_");}) && shen_tail_call(shen_get_fn_js(shen_sh$question$), shen_tail_call(shen_tlstr, V1521))));
}
shen_sh$question$;

function shen_doubleunderline$question$(V1522) {
  if (V1522 == undefined) return shen_doubleunderline$question$;
  return (shen_is_type_js(V1522, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_dh$question$), shen_tail_call(shen_str, V1522)));
}
shen_doubleunderline$question$;

function shen_dh$question$(V1523) {
  if (V1523 == undefined) return shen_dh$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js("=", V1523);})) ? true : (shen_tail_call(function() {return shen_equal$question$_js(V1523[0], "=");}) && shen_tail_call(shen_get_fn_js(shen_dh$question$), shen_tail_call(shen_tlstr, V1523))));
}
shen_dh$question$;

function shen_process_datatype(V1524) {
  if (V1524 == undefined) return shen_process_datatype;
  return (function lambda1564(V1525) {return (V1525 == undefined) ? lambda1564 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_remember_datatype)(shen_tail_call(shen_get_fn_js(shen_s_prolog), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V1524), V1525))));});});
}
shen_process_datatype;

function shen_remember_datatype(V1530) {
  if (V1530 == undefined) return shen_remember_datatype;
  return ((shen_is_type_js(V1530, shen_type_cons)) ? ((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V1530[1]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]))),
  ((shen_globals[[shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V1530[1]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"]))),
  V1530[1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_remember_datatype"])));
}
shen_remember_datatype;

function shen_rules_$gt$horn_clauses(V1533) {
  if (V1533 == undefined) return shen_rules_$gt$horn_clauses;
  return (function lambda1565(V1534) {return (V1534 == undefined) ? lambda1565 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1534))) ? [] : (((shen_is_type_js(V1534, shen_type_cons) && (shen_is_type_js(V1534[1], shen_tuple) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_single"], shen_tail_call(shen_fst, V1534[1]));})))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause), V1533), shen_tail_call(shen_snd, V1534[1])), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V1533), V1534[2])] : (((shen_is_type_js(V1534, shen_type_cons) && (shen_is_type_js(V1534[1], shen_tuple) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_double"], shen_tail_call(shen_fst, V1534[1]));})))) ? (shen_tail_call(shen_get_fn_js(shen_rules_$gt$horn_clauses), V1533)(shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(shen_double_$gt$singles), shen_tail_call(shen_snd, V1534[1]))), V1534[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_rules_$gt$horn_clauses"])))));});});
}
shen_rules_$gt$horn_clauses;

function shen_double_$gt$singles(V1535) {
  if (V1535 == undefined) return shen_double_$gt$singles;
  return [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_right_rule), V1535), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_left_rule), V1535), []]];
}
shen_double_$gt$singles;

function shen_right_rule(V1536) {
  if (V1536 == undefined) return shen_right_rule;
  return [shen_tuple, [shen_type_symbol, "shen_single"], V1536];
}
shen_right_rule;

function shen_left_rule(V1537) {
  if (V1537 == undefined) return shen_left_rule;
  return (((shen_is_type_js(V1537, shen_type_cons) && (shen_is_type_js(V1537[2], shen_type_cons) && (shen_is_type_js(V1537[2][2], shen_type_cons) && (shen_is_type_js(V1537[2][2][1], shen_tuple) && ((shen_empty$question$_js(shen_tail_call(shen_fst, V1537[2][2][1]))) && (shen_empty$question$_js(V1537[2][2][2])))))))) ? ((function(Q) {return new Shen_tco_obj(function() {return ((function(NewConclusion) {return new Shen_tco_obj(function() {return ((function(NewPremises) {return new Shen_tco_obj(function() {return [shen_tuple, [shen_type_symbol, "shen_single"], [shen_type_cons, V1537[1], [shen_type_cons, NewPremises, [shen_type_cons, NewConclusion, []]]]];});})([shen_type_cons, [shen_tuple, shen_tail_call(shen_tail_call(shen_map, (function lambda1566(V1538) {return (V1538 == undefined) ? lambda1566 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_right_$gt$left)(V1538));});})), V1537[2][1]), Q], []]))
;});})([shen_tuple, [shen_type_cons, shen_tail_call(shen_snd, V1537[2][2][1]), []], Q]))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "Qv"])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_left_rule"])));
}
shen_left_rule;

function shen_right_$gt$left(V1543) {
  if (V1543 == undefined) return shen_right_$gt$left;
  return (((shen_is_type_js(V1543, shen_tuple) && (shen_empty$question$_js(shen_tail_call(shen_fst, V1543))))) ? (shen_snd(V1543)) : (shen_tail_call(shen_interror, "syntax error with ==========~%")([])));
}
shen_right_$gt$left;

function shen_rule_$gt$horn_clause(V1544) {
  if (V1544 == undefined) return shen_rule_$gt$horn_clause;
  return (function lambda1567(V1545) {return (V1545 == undefined) ? lambda1567 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1545, shen_type_cons) && (shen_is_type_js(V1545[2], shen_type_cons) && (shen_is_type_js(V1545[2][2], shen_type_cons) && (shen_is_type_js(V1545[2][2][1], shen_tuple) && (shen_empty$question$_js(V1545[2][2][2]))))))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause_head), V1544), shen_tail_call(shen_snd, V1545[2][2][1])), [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rule_$gt$horn_clause_body), V1545[1]), V1545[2][1]), shen_tail_call(shen_fst, V1545[2][2][1])), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_rule_$gt$horn_clause"])));});});
}
shen_rule_$gt$horn_clause;

function shen_rule_$gt$horn_clause_head(V1546) {
  if (V1546 == undefined) return shen_rule_$gt$horn_clause_head;
  return (function lambda1568(V1547) {return (V1547 == undefined) ? lambda1568 : new Shen_tco_obj(function() {return [shen_type_cons, V1546, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_mode_ify), V1547), [shen_type_cons, [shen_type_symbol, "Context"], []]]];});});
}
shen_rule_$gt$horn_clause_head;

function shen_mode_ify(V1548) {
  if (V1548 == undefined) return shen_mode_ify;
  return (((shen_is_type_js(V1548, shen_type_cons) && (shen_is_type_js(V1548[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V1548[2][1]);}) && (shen_is_type_js(V1548[2][2], shen_type_cons) && (shen_empty$question$_js(V1548[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, [shen_type_cons, V1548[1], [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1548[2][2][1], [shen_type_cons, [shen_type_symbol, "$plus$"], []]]], []]]], [shen_type_cons, [shen_type_symbol, "_"], []]]] : V1548);
}
shen_mode_ify;

function shen_rule_$gt$horn_clause_body(V1549) {
  if (V1549 == undefined) return shen_rule_$gt$horn_clause_body;
  return (function lambda1573(V1550) {return (V1550 == undefined) ? lambda1573 : new Shen_tco_obj(function() {return (function lambda1572(V1551) {return (V1551 == undefined) ? lambda1572 : new Shen_tco_obj(function() {return ((function(Variables) {return new Shen_tco_obj(function() {return ((function(Predicates) {return new Shen_tco_obj(function() {return ((function(SearchLiterals) {return new Shen_tco_obj(function() {return ((function(SearchClauses) {return new Shen_tco_obj(function() {return ((function(SideLiterals) {return new Shen_tco_obj(function() {return ((function(PremissLiterals) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_append, SearchLiterals)(shen_tail_call(shen_tail_call(shen_append, SideLiterals), PremissLiterals)));});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1571(X) {return (X == undefined) ? lambda1571 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_construct_premiss_literal), X)((shen_empty$question$_js(V1551))));});})), V1550)))
;});})(shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V1549)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clauses), Predicates), V1551), Variables)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_literals), Predicates), Variables), [shen_type_symbol, "Context"]), [shen_type_symbol, "Context1"])))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1570(X) {return (X == undefined) ? lambda1570 : new Shen_tco_obj(function() {return (shen_gensym([shen_type_symbol, "shen_cl"]));});})), V1551)))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1569(V1552) {return (V1552 == undefined) ? lambda1569 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_extract$_vars)(V1552));});})), V1551)))
;});});});});
}
shen_rule_$gt$horn_clause_body;

function shen_construct_search_literals(V1557) {
  if (V1557 == undefined) return shen_construct_search_literals;
  return (function lambda1576(V1558) {return (V1558 == undefined) ? lambda1576 : new Shen_tco_obj(function() {return (function lambda1575(V1559) {return (V1559 == undefined) ? lambda1575 : new Shen_tco_obj(function() {return (function lambda1574(V1560) {return (V1560 == undefined) ? lambda1574 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1557)) && (shen_empty$question$_js(V1558)))) ? [] : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_csl_help), V1557), V1558), V1559)(V1560)));});});});});});});
}
shen_construct_search_literals;

function shen_csl_help(V1563) {
  if (V1563 == undefined) return shen_csl_help;
  return (function lambda1579(V1564) {return (V1564 == undefined) ? lambda1579 : new Shen_tco_obj(function() {return (function lambda1578(V1565) {return (V1565 == undefined) ? lambda1578 : new Shen_tco_obj(function() {return (function lambda1577(V1566) {return (V1566 == undefined) ? lambda1577 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1563)) && (shen_empty$question$_js(V1564)))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, [shen_type_symbol, "ContextOut"], [shen_type_cons, V1565, []]]], []] : (((shen_is_type_js(V1563, shen_type_cons) && shen_is_type_js(V1564, shen_type_cons))) ? [shen_type_cons, [shen_type_cons, V1563[1], [shen_type_cons, V1565, [shen_type_cons, V1566, V1564[1]]]], shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_csl_help), V1563[2]), V1564[2]), V1566), shen_tail_call(shen_gensym, [shen_type_symbol, "Context"]))] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_csl_help"]))));});});});});});});
}
shen_csl_help;

function shen_construct_search_clauses(V1567) {
  if (V1567 == undefined) return shen_construct_search_clauses;
  return (function lambda1581(V1568) {return (V1568 == undefined) ? lambda1581 : new Shen_tco_obj(function() {return (function lambda1580(V1569) {return (V1569 == undefined) ? lambda1580 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1567)) && ((shen_empty$question$_js(V1568)) && (shen_empty$question$_js(V1569))))) ? [shen_type_symbol, "shen_skip"] : (((shen_is_type_js(V1567, shen_type_cons) && (shen_is_type_js(V1568, shen_type_cons) && shen_is_type_js(V1569, shen_type_cons)))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clause), V1567[1]), V1568[1]), V1569[1]),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_search_clauses), V1567[2]), V1568[2])(V1569[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_search_clauses"]))));});});});});
}
shen_construct_search_clauses;

function shen_construct_search_clause(V1570) {
  if (V1570 == undefined) return shen_construct_search_clause;
  return (function lambda1583(V1571) {return (V1571 == undefined) ? lambda1583 : new Shen_tco_obj(function() {return (function lambda1582(V1572) {return (V1572 == undefined) ? lambda1582 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_s_prolog)([shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_base_search_clause), V1570), V1571), V1572), [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_recursive_search_clause), V1570), V1571), V1572), []]]));});});});});
}
shen_construct_search_clause;

function shen_construct_base_search_clause(V1573) {
  if (V1573 == undefined) return shen_construct_base_search_clause;
  return (function lambda1585(V1574) {return (V1574 == undefined) ? lambda1585 : new Shen_tco_obj(function() {return (function lambda1584(V1575) {return (V1575 == undefined) ? lambda1584 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, V1573, [shen_type_cons, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_mode_ify), V1574), [shen_type_symbol, "In"]], [shen_type_cons, [shen_type_symbol, "In"], V1575]]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [], []]]];});});});});
}
shen_construct_base_search_clause;

function shen_construct_recursive_search_clause(V1576) {
  if (V1576 == undefined) return shen_construct_recursive_search_clause;
  return (function lambda1587(V1577) {return (V1577 == undefined) ? lambda1587 : new Shen_tco_obj(function() {return (function lambda1586(V1578) {return (V1578 == undefined) ? lambda1586 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_cons, V1576, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "Assumption"], [shen_type_symbol, "Assumptions"]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "Assumption"], [shen_type_symbol, "Out"]], V1578]]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, [shen_type_cons, V1576, [shen_type_cons, [shen_type_symbol, "Assumptions"], [shen_type_cons, [shen_type_symbol, "Out"], V1578]]], []], []]]];});});});});
}
shen_construct_recursive_search_clause;

function shen_construct_side_literals(V1583) {
  if (V1583 == undefined) return shen_construct_side_literals;
  return (((shen_empty$question$_js(V1583))) ? [] : (((shen_is_type_js(V1583, shen_type_cons) && (shen_is_type_js(V1583[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V1583[1][1]);}) && (shen_is_type_js(V1583[1][2], shen_type_cons) && (shen_empty$question$_js(V1583[1][2][2]))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "when"], V1583[1][2]], shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V1583[2])] : (((shen_is_type_js(V1583, shen_type_cons) && (shen_is_type_js(V1583[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V1583[1][1]);}) && (shen_is_type_js(V1583[1][2], shen_type_cons) && (shen_is_type_js(V1583[1][2][2], shen_type_cons) && (shen_empty$question$_js(V1583[1][2][2][2])))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "is"], V1583[1][2]], shen_tail_call(shen_get_fn_js(shen_construct_side_literals), V1583[2])] : ((shen_is_type_js(V1583, shen_type_cons)) ? (shen_get_fn_js(shen_construct_side_literals)(V1583[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_side_literals"]))))));
}
shen_construct_side_literals;

function shen_construct_premiss_literal(V1588) {
  if (V1588 == undefined) return shen_construct_premiss_literal;
  return (function lambda1588(V1589) {return (V1589 == undefined) ? lambda1588 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1588, shen_tuple)) ? [shen_type_cons, [shen_type_symbol, "shen_t$asterisk$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), shen_tail_call(shen_snd, V1588)), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_context), V1589), shen_tail_call(shen_fst, V1588)), []]]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], V1588);})) ? [shen_type_cons, [shen_type_symbol, "$excl$"], []] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_premiss_literal"]))));});});
}
shen_construct_premiss_literal;

function shen_construct_context(V1590) {
  if (V1590 == undefined) return shen_construct_context;
  return (function lambda1589(V1591) {return (V1591 == undefined) ? lambda1589 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(true, V1590);}) && (shen_empty$question$_js(V1591)))) ? [shen_type_symbol, "Context"] : (((shen_tail_call(function() {return shen_equal$question$_js(false, V1590);}) && (shen_empty$question$_js(V1591)))) ? [shen_type_symbol, "ContextOut"] : ((shen_is_type_js(V1591, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V1591[1]), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_construct_context), V1590), V1591[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_construct_context"])))));});});
}
shen_construct_context;

function shen_recursive$_cons$_form(V1592) {
  if (V1592 == undefined) return shen_recursive$_cons$_form;
  return ((shen_is_type_js(V1592, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V1592[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_recursive$_cons$_form), V1592[2]), []]]] : V1592);
}
shen_recursive$_cons$_form;

function shen_preclude(V1593) {
  if (V1593 == undefined) return shen_preclude;
  return ((function(FilterDatatypes) {return new Shen_tco_obj(function() {return (shen_value([shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])), V1593))))
;
}
shen_preclude;

function shen_include(V1594) {
  if (V1594 == undefined) return shen_include;
  return ((function(ValidTypes) {return new Shen_tco_obj(function() {return ((function(NewDatatypes) {return new Shen_tco_obj(function() {return (shen_value([shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"]));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_union, ValidTypes), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])))))
;});})(shen_tail_call(shen_tail_call(shen_intersection, V1594), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"]))))
;
}
shen_include;

function shen_preclude_all_but(V1595) {
  if (V1595 == undefined) return shen_preclude_all_but;
  return (shen_preclude(shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"])), V1595)));
}
shen_preclude_all_but;

function shen_include_all_but(V1596) {
  if (V1596 == undefined) return shen_include_all_but;
  return (shen_include(shen_tail_call(shen_tail_call(shen_difference, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"])), V1596)));
}
shen_include_all_but;

function shen_synonyms_help(V1601) {
  if (V1601 == undefined) return shen_synonyms_help;
  return (((shen_empty$question$_js(V1601))) ? [shen_type_symbol, "synonyms"] : (((shen_is_type_js(V1601, shen_type_cons) && shen_is_type_js(V1601[2], shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pushnew), [shen_type_cons, V1601[1], V1601[2][1]]), [shen_type_symbol, "shen_$asterisk$synonyms$asterisk$"]),
  (shen_get_fn_js(shen_synonyms_help)(V1601[2][2]))) : (shen_tail_call(shen_interror, "odd number of synonyms~%")([shen_tuple, [], []]))));
}
shen_synonyms_help;

function shen_pushnew(V1602) {
  if (V1602 == undefined) return shen_pushnew;
  return (function lambda1590(V1603) {return (V1603 == undefined) ? lambda1590 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_tail_call(shen_element$question$, V1602), shen_tail_call(shen_value, V1603))) ? (shen_value(V1603)) : (shen_globals[V1603[1]] = [shen_type_cons, V1602, shen_tail_call(shen_value, V1603)]));});});
}
shen_pushnew;



//## FILE js/yacc.js

;

function shen_yacc(V293) {
  if (V293 == undefined) return shen_yacc;
  return (((shen_is_type_js(V293, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defcc"], V293[1]);}) && shen_is_type_js(V293[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_yacc_$gt$shen), V293[2][1])(V293[2][2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_yacc"])));
}
shen_yacc;

function shen_yacc_$gt$shen(V294) {
  if (V294 == undefined) return shen_yacc_$gt$shen;
  return (function lambda1790(V295) {return (V295 == undefined) ? lambda1790 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V294, shen_tail_call(shen_get_fn_js(shen_yacc$_cases), shen_tail_call(shen_tail_call(shen_map, (function lambda1789(V296) {return (V296 == undefined) ? lambda1789 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_cc$_body)(V296));});})), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V295), [])))]];});});
}
shen_yacc_$gt$shen;

function shen_yacc$_cases(V297) {
  if (V297 == undefined) return shen_yacc$_cases;
  return (shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_mapcan, (function lambda1791(Case) {return (Case == undefined) ? lambda1791 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "Stream"], [shen_type_cons, [shen_type_symbol, "$lt$_"], [shen_type_cons, Case, []]]];});})), V297))([shen_type_cons, [shen_type_symbol, "$_"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]]]));
}
shen_yacc$_cases;

function shen_first$_n(V302) {
  if (V302 == undefined) return shen_first$_n;
  return (function lambda1792(V303) {return (V303 == undefined) ? lambda1792 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V302);})) ? [] : (((shen_empty$question$_js(V303))) ? [] : ((shen_is_type_js(V303, shen_type_cons)) ? [shen_type_cons, V303[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_first$_n), (V302 - 1)), V303[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_first$_n"])))));});});
}
shen_first$_n;

function shen_split$_cc$_rules(V304) {
  if (V304 == undefined) return shen_split$_cc$_rules;
  return (function lambda1793(V305) {return (V305 == undefined) ? lambda1793 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V304)) && (shen_empty$question$_js(V305)))) ? [] : (((shen_empty$question$_js(V304))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), shen_tail_call(shen_reverse, V305)), []), []] : (((shen_is_type_js(V304, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$sc$"], V304[1]);}))) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), shen_tail_call(shen_reverse, V305)), []), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V304[2]), [])] : ((shen_is_type_js(V304, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rules), V304[2])([shen_type_cons, V304[1], V305])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_split$_cc$_rules"]))))));});});
}
shen_split$_cc$_rules;

function shen_split$_cc$_rule(V306) {
  if (V306 == undefined) return shen_split$_cc$_rule;
  return (function lambda1795(V307) {return (V307 == undefined) ? lambda1795 : new Shen_tco_obj(function() {return (((shen_is_type_js(V306, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$$eq$"], V306[1]);}) && (shen_is_type_js(V306[2], shen_type_cons) && (shen_empty$question$_js(V306[2][2])))))) ? [shen_type_cons, shen_tail_call(shen_reverse, V307), V306[2]] : (((shen_is_type_js(V306, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$$eq$"], V306[1]);}))) ? [shen_type_cons, shen_tail_call(shen_reverse, V307), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), V306[2]), []]] : (((shen_empty$question$_js(V306))) ? (shen_tail_call(shen_tail_call(shen_intoutput, "warning: "), []),
  (shen_tail_call(shen_tail_call(shen_map, (function lambda1794(X) {return (X == undefined) ? lambda1794 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~A ")([shen_tuple, X, []]));});})), shen_tail_call(shen_reverse, V307)),
  (shen_tail_call(shen_tail_call(shen_intoutput, "has no semantics.~%"), []),
  (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), [shen_type_cons, [shen_type_symbol, "$colon$$eq$"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), shen_tail_call(shen_reverse, V307)), []]])(V307))))) : ((shen_is_type_js(V306, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_split$_cc$_rule), V306[2])([shen_type_cons, V306[1], V307])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_split$_cc$_rule"]))))));});});
}
shen_split$_cc$_rule;

function shen_default$_semantics(V308) {
  if (V308 == undefined) return shen_default$_semantics;
  return (((shen_empty$question$_js(V308))) ? [] : (((shen_is_type_js(V308, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V308[1]))) ? ((function(PS) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V308[2]))) ? PS : [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, PS, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), V308[2]), []]]]);});})([shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V308[1]), []]]))
 : ((shen_is_type_js(V308, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, V308[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_default$_semantics), V308[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_default$_semantics"])))));
}
shen_default$_semantics;

function shen_cc$_body(V309) {
  if (V309 == undefined) return shen_cc$_body;
  return (((shen_is_type_js(V309, shen_type_cons) && (shen_is_type_js(V309[2], shen_type_cons) && (shen_empty$question$_js(V309[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V309[1]), [shen_type_symbol, "Stream"])(V309[2][1])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_cc$_body"])));
}
shen_cc$_body;

function shen_syntax(V310) {
  if (V310 == undefined) return shen_syntax;
  return (function lambda1797(V311) {return (V311 == undefined) ? lambda1797 : new Shen_tco_obj(function() {return (function lambda1796(V312) {return (V312 == undefined) ? lambda1796 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V310))) ? [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V311, []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_semantics), V312), []]]] : ((shen_is_type_js(V310, shen_type_cons)) ? ((shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_recursive$_descent), V310), V311)(V312)) : ((shen_tail_call(shen_get_fn_js(shen_terminal$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_check$_stream), V310), V311)(V312)) : ((shen_tail_call(shen_get_fn_js(shen_jump$_stream$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_jump$_stream), V310), V311)(V312)) : ((shen_tail_call(shen_get_fn_js(shen_list$_stream$question$), V310[1])) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_list$_stream), shen_tail_call(shen_get_fn_js(shen_decons), V310[1])), V310[2]), V311)(V312)) : (shen_tail_call(shen_interror, "~A is not legal syntax~%")([shen_tuple, V310[1], []])))))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_syntax"]))));});});});});
}
shen_syntax;

function shen_list$_stream$question$(V321) {
  if (V321 == undefined) return shen_list$_stream$question$;
  return ((shen_is_type_js(V321, shen_type_cons)) ? true : false);
}
shen_list$_stream$question$;

function shen_decons(V322) {
  if (V322 == undefined) return shen_decons;
  return (((shen_is_type_js(V322, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V322[1]);}) && (shen_is_type_js(V322[2], shen_type_cons) && (shen_is_type_js(V322[2][2], shen_type_cons) && (shen_empty$question$_js(V322[2][2][2]))))))) ? [shen_type_cons, V322[2][1], shen_tail_call(shen_get_fn_js(shen_decons), V322[2][2][1])] : V322);
}
shen_decons;

function shen_list$_stream(V323) {
  if (V323 == undefined) return shen_list$_stream;
  return (function lambda1800(V324) {return (V324 == undefined) ? lambda1800 : new Shen_tco_obj(function() {return (function lambda1799(V325) {return (V325 == undefined) ? lambda1799 : new Shen_tco_obj(function() {return (function lambda1798(V326) {return (V326 == undefined) ? lambda1798 : new Shen_tco_obj(function() {return ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})([shen_type_cons, [shen_type_symbol, "shen_snd_or_fail"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V323), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V325, []]], []]]]), [shen_type_cons, [shen_type_symbol, "shen_leave$excl$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V324), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V325, []]], []]]]), V326), []]]), []]]))
;});})([shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V325, []]], []]], []]], []]]]))
;});});});});});});
}
shen_list$_stream;

function shen_snd_or_fail(V333) {
  if (V333 == undefined) return shen_snd_or_fail;
  return ((shen_is_type_js(V333, shen_tuple)) ? (shen_snd(V333)) : shen_fail_obj);
}
shen_snd_or_fail;

function shen_grammar$_symbol$question$(V334) {
  if (V334 == undefined) return shen_grammar$_symbol$question$;
  return (shen_is_type_js(V334, shen_type_symbol) && shen_tail_call((function(Cs) {return new Shen_tco_obj(function() {return (shen_tail_call(function() {return shen_equal$question$_js(Cs[1], "<");}) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_reverse, Cs)[1], ">");}));});}), shen_tail_call(shen_explode, V334))
);
}
shen_grammar$_symbol$question$;

function shen_recursive$_descent(V335) {
  if (V335 == undefined) return shen_recursive$_descent;
  return (function lambda1802(V336) {return (V336 == undefined) ? lambda1802 : new Shen_tco_obj(function() {return (function lambda1801(V337) {return (V337 == undefined) ? lambda1801 : new Shen_tco_obj(function() {return ((shen_is_type_js(V335, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V335[1]), [shen_type_cons, Test, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V335[1]), []]]], []]], [shen_type_cons, Action, [shen_type_cons, Else, []]]]], []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V335[2]), shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V335[1])), V337)))
;});})([shen_type_cons, V335[1], [shen_type_cons, V336, []]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_recursive$_descent"])));});});});});
}
shen_recursive$_descent;

function shen_terminal$question$(V346) {
  if (V346 == undefined) return shen_terminal$question$;
  return ((shen_is_type_js(V346, shen_type_cons)) ? false : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V346);})) ? false : true));
}
shen_terminal$question$;

function shen_jump$_stream$question$(V351) {
  if (V351 == undefined) return shen_jump$_stream$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V351);})) ? true : false);
}
shen_jump$_stream$question$;

function shen_check$_stream(V352) {
  if (V352 == undefined) return shen_check$_stream;
  return (function lambda1804(V353) {return (V353 == undefined) ? lambda1804 : new Shen_tco_obj(function() {return (function lambda1803(V354) {return (V354 == undefined) ? lambda1803 : new Shen_tco_obj(function() {return ((shen_is_type_js(V352, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V352[2]), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V353, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V353, []]], []]]]), V354)))
;});})([shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V353, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V352[1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V353, []]], []]], []]]], []]]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_check$_stream"])));});});});});
}
shen_check$_stream;

function shen_reassemble(V356) {
  if (V356 == undefined) return shen_reassemble;
  return (function lambda1805(V357) {return (V357 == undefined) ? lambda1805 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V357, shen_fail_obj);})) ? V357 : [shen_tuple, V356, V357]);});});
}
shen_reassemble;

function shen_jump$_stream(V358) {
  if (V358 == undefined) return shen_jump$_stream;
  return (function lambda1807(V359) {return (V359 == undefined) ? lambda1807 : new Shen_tco_obj(function() {return (function lambda1806(V360) {return (V360 == undefined) ? lambda1806 : new Shen_tco_obj(function() {return ((shen_is_type_js(V358, shen_type_cons)) ? ((function(Test) {return new Shen_tco_obj(function() {return ((function(Action) {return new Shen_tco_obj(function() {return ((function(Else) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, Test, [shen_type_cons, Action, [shen_type_cons, Else, []]]]];});})([shen_type_cons, [shen_type_symbol, "fail"], []]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_syntax), V358[2]), [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V359, []]], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, V359, []]], []]]]), V360)))
;});})([shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, V359, []]], []]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_jump$_stream"])));});});});});
}
shen_jump$_stream;

function shen_semantics(V361) {
  if (V361 == undefined) return shen_semantics;
  return (((shen_is_type_js(V361, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_leave$excl$"], V361[1]);}) && (shen_is_type_js(V361[2], shen_type_cons) && (shen_empty$question$_js(V361[2][2])))))) ? V361[2][1] : (((shen_empty$question$_js(V361))) ? [] : ((shen_tail_call(shen_get_fn_js(shen_grammar$_symbol$question$), V361)) ? [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "Parse$_"]), V361), []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_o_"], V361);})) ? [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, [shen_type_symbol, "Stream"], []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$asterisk$_"], V361);})) ? [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, [shen_type_symbol, "Stream"], []]], []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_s_"], V361);})) ? [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, [shen_type_symbol, "Stream"], []]] : ((shen_is_type_js(V361, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1808(V362) {return (V362 == undefined) ? lambda1808 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_semantics)(V362));});}))(V361)) : V361)))))));
}
shen_semantics;



//## FILE js/writer.js

;

function shen_print(V1040) {
  if (V1040 == undefined) return shen_print;
  return (shen_tail_call(shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), [shen_type_cons, "~", [shen_type_cons, "S", []]]), [shen_tuple, V1040, [shen_type_symbol, "shen_skip"]])), shen_tail_call(shen_stinput, 0)),
  V1040);
}
shen_print;

function shen_format(V1041) {
  if (V1041 == undefined) return shen_format;
  return (function lambda1777(V1042) {return (V1042 == undefined) ? lambda1777 : new Shen_tco_obj(function() {return (function lambda1776(V1043) {return (V1043 == undefined) ? lambda1776 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V1041);})) ? (shen_tail_call(shen_intoutput, V1042)([shen_tuple, V1043, []])) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V1041);})) ? (shen_tail_call(shen_intmake_string, V1042)([shen_tuple, V1043, []])) : (shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_explode, V1042)), V1043))(V1041))));});});});});
}
shen_format;

function shen_intoutput(V1048) {
  if (V1048 == undefined) return shen_intoutput;
  return (function lambda1778(V1049) {return (V1049 == undefined) ? lambda1778 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"]), "Shen hushed");})) ? "Shen hushed" : ((shen_tail_call(function() {return shen_equal$question$_js("Shen unhushed", V1048);})) ? "Shen unhushed" : (shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V1048)), V1049))(shen_tail_call(shen_stinput, 0)))));});});
}
shen_intoutput;

function shen_interror(V1050) {
  if (V1050 == undefined) return shen_interror;
  return (function lambda1779(V1051) {return (V1051 == undefined) ? lambda1779 : new Shen_tco_obj(function() {return (shen_simple_error(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V1050)), V1051)));});});
}
shen_interror;

function shen_intmake_string(V1052) {
  if (V1052 == undefined) return shen_intmake_string;
  return (function lambda1780(V1053) {return (V1053 == undefined) ? lambda1780 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V1052))(V1053));});});
}
shen_intmake_string;

function shen_ms_h(V1056) {
  if (V1056 == undefined) return shen_ms_h;
  return (function lambda1781(V1057) {return (V1057 == undefined) ? lambda1781 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1056))) ? "" : (((shen_is_type_js(V1056, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("~", V1056[1]);}) && (shen_is_type_js(V1056[2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("%", V1056[2][1]);}))))) ? (shen_tail_call(shen_n_$gt$string, 10) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V1056[2][2]), V1057)) : (((shen_is_type_js(V1056, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("~", V1056[1]);}) && (shen_is_type_js(V1056[2], shen_type_cons) && (shen_is_type_js(V1057, shen_tuple) && shen_tail_call(shen_tail_call(shen_element$question$, V1056[2][1]), [shen_type_cons, "A", [shen_type_cons, "S", [shen_type_cons, "R", []]]])))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1056[2][1]), shen_tail_call(shen_fst, V1057)) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V1056[2][2]), shen_tail_call(shen_snd, V1057))) : ((shen_is_type_js(V1056, shen_type_cons)) ? (V1056[1] + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V1056[2]), V1057)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_ms_h"]))))));});});
}
shen_ms_h;

function shen_ob_$gt$str(V1058) {
  if (V1058 == undefined) return shen_ob_$gt$str;
  return (function lambda1785(V1059) {return (V1059 == undefined) ? lambda1785 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1059))) ? ((shen_tail_call(function() {return shen_equal$question$_js(V1058, "R");})) ? "()" : "[]") : ((shen_tail_call(function() {return shen_equal$question$_js(V1059, shen_tail_call(shen_vector, 0));})) ? "<>" : ((shen_is_type_js(V1059, shen_type_cons)) ? (shen_get_fn_js(shen_cn_all)(shen_tail_call(shen_tail_call(shen_append, ((shen_tail_call(function() {return shen_equal$question$_js(V1058, "R");})) ? [shen_type_cons, "(", []] : [shen_type_cons, "[", []])), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), V1059[1]), []]), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"])), (function lambda1782(Z) {return (Z == undefined) ? lambda1782 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), Z), []]];});})), V1059[2])), ((shen_tail_call(function() {return shen_equal$question$_js(V1058, "R");})) ? [shen_type_cons, ")", []] : [shen_type_cons, "]", []])))))) : ((shen_vector$question$_js(V1059)) ? ((function(L) {return new Shen_tco_obj(function() {return ((function(E) {return new Shen_tco_obj(function() {return ((function(V) {return new Shen_tco_obj(function() {return V;});})(("<" + (E + ">"))))
;});})(shen_tail_call(shen_tlstr, shen_tail_call(shen_get_fn_js(shen_cn_all), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"]) - 1)), (function lambda1783(Z) {return (Z == undefined) ? lambda1783 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), shen_tail_call(shen_get_fn_js(shen_blank_fail), Z)), []]];});})), L)))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V1059), 1)))
 : ((((!(typeof(V1059) == 'string')) && shen_absvector$question$_js(V1059))) ? new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), "A"), shen_tail_call(shen_absvector_ref_js(V1059, 0), V1059));}, function(Ignore) {return shen_tail_call((function(L) {return new Shen_tco_obj(function() {return shen_tail_call((function(E) {return new Shen_tco_obj(function() {return shen_tail_call((function(V) {return new Shen_tco_obj(function() {return V;});}), ("<" + (E + ">")))
;});}), shen_tail_call(shen_tlstr, shen_tail_call(shen_get_fn_js(shen_cn_all), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"]) - 1)), (function lambda1784(Z) {return (Z == undefined) ? lambda1784 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V1058), Z), []]];});})), L))))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V1059), 0))
;});}) : ((shen_tail_call(function() {return shen_equal$question$_js(V1059, [shen_type_symbol, "shen_vector_failure_object"]);})) ? "..." : (((shen_tail_call(function() {return shen_equal$question$_js(V1058, "A");}) && (typeof(V1059) == 'string'))) ? V1059 : (shen_str(V1059)))))))));});});
}
shen_ob_$gt$str;

function shen_blank_fail(X) {
  if (X == undefined) return shen_blank_fail;
  return ((shen_tail_call(function() {return shen_equal$question$_js(X, shen_fail_obj);})) ? [shen_type_symbol, "shen_vector_failure_object"] : X);
}
shen_blank_fail;

function shen_tuple(V1060) {
  if (V1060 == undefined) return shen_tuple;
  return (shen_tail_call(shen_intmake_string, "(@p ~S ~S)")([shen_tuple, shen_tail_call(shen_fst, V1060), [shen_tuple, shen_tail_call(shen_snd, V1060), []]]));
}
shen_tuple;

function shen_cn_all(V1061) {
  if (V1061 == undefined) return shen_cn_all;
  return (((shen_empty$question$_js(V1061))) ? "" : ((shen_is_type_js(V1061, shen_type_cons)) ? (V1061[1] + shen_tail_call(shen_get_fn_js(shen_cn_all), V1061[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_cn_all"]))));
}
shen_cn_all;

function shen_xmapcan(V1074) {
  if (V1074 == undefined) return shen_xmapcan;
  return (function lambda1787(V1075) {return (V1075 == undefined) ? lambda1787 : new Shen_tco_obj(function() {return (function lambda1786(V1076) {return (V1076 == undefined) ? lambda1786 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1076))) ? [] : ((shen_tail_call(function() {return shen_equal$question$_js(0, V1074);})) ? [shen_type_cons, "... etc", []] : ((shen_is_type_js(V1076, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(V1075), V1076[1]))(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (V1074 - 1)), V1075), V1076[2]))) : [shen_type_cons, " |", shen_tail_call(shen_get_fn_js(V1075), V1076)])));});});});});
}
shen_xmapcan;

function shen_vector_$gt$list(V1077) {
  if (V1077 == undefined) return shen_vector_$gt$list;
  return (function lambda1788(V1078) {return (V1078 == undefined) ? lambda1788 : new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Y, [shen_type_symbol, "shen_out_of_range"]);})) ? [] : [shen_type_cons, Y, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V1077), (V1078 + 1))]);});})(trap_error_js(function() {return shen_absvector_ref_js(V1077, V1078);}, function(E) {return [shen_type_symbol, "shen_out_of_range"];})))
;});});
}
shen_vector_$gt$list;



//## FILE js/reader.js

;

(shen_globals[[shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"][1]] = shen_tail_call(shen_vector, 128));

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 126, "~");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 122, "z");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 121, "y");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 120, "x");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 119, "w");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 118, "v");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 117, "u");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 116, "t");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 115, "s");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 114, "r");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 113, "q");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 112, "p");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 111, "o");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 110, "n");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 109, "m");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 108, "l");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 107, "k");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 106, "j");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 105, "i");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 104, "h");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 103, "g");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 102, "f");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 101, "e");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 100, "d");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 99, "c");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 98, "b");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 97, "a");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 96, ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$language$asterisk$"]), "Common Lisp");})) ? "_backquote" : "`"));
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 95, "_");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 90, "Z");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 89, "Y");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 88, "X");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 87, "W");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 86, "V");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 85, "U");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 84, "T");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 83, "S");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 82, "R");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 81, "Q");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 80, "P");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 79, "O");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 78, "N");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 77, "M");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 76, "L");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 75, "K");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 74, "J");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 73, "I");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 72, "H");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 71, "G");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 70, "F");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 69, "E");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 68, "D");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 67, "C");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 66, "B");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 65, "A");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 64, "@");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 63, "?");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 62, ">");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 61, "=");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 60, "<");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 57, "9");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 56, "8");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 55, "7");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 54, "6");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 53, "5");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 52, "4");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 51, "3");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 50, "2");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 49, "1");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 48, "0");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 47, "/");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 46, ".");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 45, "-");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 43, "+");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 42, "*");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 39, ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$language$asterisk$"]), "Common Lisp");})) ? "_quote" : "'"));
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 38, "&");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 37, "%");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 36, "$");
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 35, ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$language$asterisk$"]), "Common Lisp");})) ? "_hash" : "#"));
;

shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), 33, "!");
;

function shen_lineread() {return (shen_tail_call(shen_get_fn_js(shen_lineread_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))([]));}
shen_lineread;

function shen_lineread_loop(V926) {
  if (V926 == undefined) return shen_lineread_loop;
  return (function lambda1553(V927) {return (V927 == undefined) ? lambda1553 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V926, shen_tail_call(shen_get_fn_js(shen_hat)));})) ? (shen_tail_call(shen_interror, "line read aborted")([])) : ((shen_tail_call(shen_tail_call(shen_element$question$, V926), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_newline)), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_carriage_return)), []]])) ? ((function(Line) {return new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(Line, shen_fail_obj);}) || (shen_empty$question$_js(Line)))) ? (shen_tail_call(shen_get_fn_js(shen_lineread_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(shen_tail_call(shen_tail_call(shen_append, V927), [shen_type_cons, V926, []]))) : Line);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, (function lambda1552(V928) {return (V928 == undefined) ? lambda1552 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$st$_input$gt$)(V928));});})), V927), [])))
 : (shen_tail_call(shen_get_fn_js(shen_lineread_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(shen_tail_call(shen_tail_call(shen_append, V927), [shen_type_cons, V926, []])))));});});
}
shen_lineread_loop;

function shen_read_file(V929) {
  if (V929 == undefined) return shen_read_file;
  return ((function(Bytelist) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_compile, (function lambda1554(V930) {return (V930 == undefined) ? lambda1554 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$st$_input$gt$)(V930));});})), Bytelist)((function lambda1555(V931) {return (V931 == undefined) ? lambda1555 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_read_error)(V931));});})));});})(shen_tail_call(shen_read_file_as_bytelist, V929)))
;
}
shen_read_file;

function shen_read_error(V932) {
  if (V932 == undefined) return shen_read_error;
  return (shen_tail_call(shen_interror, "read error here:~%~% ~A~%")([shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compress_50), 50), V932), []]));
}
shen_read_error;

function shen_compress_50(V937) {
  if (V937 == undefined) return shen_compress_50;
  return (function lambda1556(V938) {return (V938 == undefined) ? lambda1556 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V938))) ? "" : ((shen_tail_call(function() {return shen_equal$question$_js(0, V937);})) ? "" : ((shen_is_type_js(V938, shen_type_cons)) ? (shen_tail_call(shen_n_$gt$string, V938[1]) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compress_50), (V937 - 1)), V938[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_compress_50"])))));});});
}
shen_compress_50;

function shen_$lt$st$_input$gt$(V939) {
  if (V939 == undefined) return shen_$lt$st$_input$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$whitespaces$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$whitespaces$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$whitespaces$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$whitespaces$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$atom$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$atom$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, shen_tail_call(shen_macroexpand, shen_tail_call(shen_snd, Parse$_$lt$atom$gt$)), shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$atom$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$atom$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$comment$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$comment$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$comment$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$comment$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$comma$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$comma$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "shen_"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$comma$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$comma$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$colon$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$colon$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "$colon$"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$colon$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$colon$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$colon$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$colon$gt$);}))) ? shen_tail_call((function(Parse$_$lt$minus$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$minus$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "$colon$_"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$minus$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$minus$gt$), Parse$_$lt$colon$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$colon$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$colon$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$colon$gt$);}))) ? shen_tail_call((function(Parse$_$lt$equal$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$equal$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "$colon$$eq$"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$equal$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$equal$gt$), Parse$_$lt$colon$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$colon$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$semicolon$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$semicolon$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "$sc$"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$semicolon$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$semicolon$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$bar$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$bar$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "bar$excl$"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$bar$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$bar$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$rcurly$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rcurly$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "$cbraceclose$"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$rcurly$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rcurly$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$lcurly$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$lcurly$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), [shen_type_cons, [shen_type_symbol, "$cbraceopen$"], shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), Parse$_$lt$lcurly$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$lcurly$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$lrb$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$lrb$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rrb$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rrb$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input2$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_package_macro), shen_tail_call(shen_macroexpand, shen_tail_call(shen_snd, Parse$_$lt$st$_input1$gt$))), shen_tail_call(shen_snd, Parse$_$lt$st$_input2$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input2$gt$), Parse$_$lt$rrb$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rrb$gt$), Parse$_$lt$st$_input1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input1$gt$), Parse$_$lt$lrb$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$lrb$gt$), V939))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$lsb$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$lsb$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input1$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input1$gt$);}))) ? shen_tail_call((function(Parse$_$lt$rsb$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$rsb$gt$);}))) ? shen_tail_call((function(Parse$_$lt$st$_input2$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input2$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input2$gt$)), [shen_type_cons, shen_tail_call(shen_macroexpand, shen_tail_call(shen_get_fn_js(shen_cons$_form), shen_tail_call(shen_snd, Parse$_$lt$st$_input1$gt$))), shen_tail_call(shen_snd, Parse$_$lt$st$_input2$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input2$gt$), Parse$_$lt$rsb$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$rsb$gt$), Parse$_$lt$st$_input1$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input1$gt$), Parse$_$lt$lsb$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$lsb$gt$), V939))
))
;
}
shen_$lt$st$_input$gt$;

function shen_$lt$lsb$gt$(V940) {
  if (V940 == undefined) return shen_$lt$lsb$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V940), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V940)[2]), shen_tail_call(shen_snd, V940)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V940)[1], 91);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$lsb$gt$;

function shen_$lt$rsb$gt$(V941) {
  if (V941 == undefined) return shen_$lt$rsb$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V941), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V941)[2]), shen_tail_call(shen_snd, V941)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V941)[1], 93);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$rsb$gt$;

function shen_$lt$lcurly$gt$(V942) {
  if (V942 == undefined) return shen_$lt$lcurly$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V942), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V942)[2]), shen_tail_call(shen_snd, V942)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V942)[1], 123);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$lcurly$gt$;

function shen_$lt$rcurly$gt$(V943) {
  if (V943 == undefined) return shen_$lt$rcurly$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V943), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V943)[2]), shen_tail_call(shen_snd, V943)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V943)[1], 125);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$rcurly$gt$;

function shen_$lt$bar$gt$(V944) {
  if (V944 == undefined) return shen_$lt$bar$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V944), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V944)[2]), shen_tail_call(shen_snd, V944)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V944)[1], 124);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$bar$gt$;

function shen_$lt$semicolon$gt$(V945) {
  if (V945 == undefined) return shen_$lt$semicolon$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V945), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V945)[2]), shen_tail_call(shen_snd, V945)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V945)[1], 59);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$semicolon$gt$;

function shen_$lt$colon$gt$(V946) {
  if (V946 == undefined) return shen_$lt$colon$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V946), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V946)[2]), shen_tail_call(shen_snd, V946)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V946)[1], 58);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$colon$gt$;

function shen_$lt$comma$gt$(V947) {
  if (V947 == undefined) return shen_$lt$comma$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V947), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V947)[2]), shen_tail_call(shen_snd, V947)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V947)[1], 44);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$comma$gt$;

function shen_$lt$equal$gt$(V948) {
  if (V948 == undefined) return shen_$lt$equal$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V948), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V948)[2]), shen_tail_call(shen_snd, V948)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V948)[1], 61);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$equal$gt$;

function shen_$lt$minus$gt$(V949) {
  if (V949 == undefined) return shen_$lt$minus$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V949), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V949)[2]), shen_tail_call(shen_snd, V949)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V949)[1], 45);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$minus$gt$;

function shen_$lt$lrb$gt$(V950) {
  if (V950 == undefined) return shen_$lt$lrb$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V950), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V950)[2]), shen_tail_call(shen_snd, V950)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V950)[1], 40);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$lrb$gt$;

function shen_$lt$rrb$gt$(V951) {
  if (V951 == undefined) return shen_$lt$rrb$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V951), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V951)[2]), shen_tail_call(shen_snd, V951)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V951)[1], 41);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$rrb$gt$;

function shen_$lt$atom$gt$(V952) {
  if (V952 == undefined) return shen_$lt$atom$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$sym$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$sym$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$sym$gt$)), shen_tail_call(shen_snd, Parse$_$lt$sym$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$sym$gt$), V952))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$number$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$number$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$number$gt$)), shen_tail_call(shen_snd, Parse$_$lt$number$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$number$gt$), V952))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$str$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$str$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$str$gt$)), shen_tail_call(shen_get_fn_js(shen_control_chars), shen_tail_call(shen_snd, Parse$_$lt$str$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$str$gt$), V952))
))
;
}
shen_$lt$atom$gt$;

function shen_control_chars(V953) {
  if (V953 == undefined) return shen_control_chars;
  return (((shen_empty$question$_js(V953))) ? "" : (((shen_is_type_js(V953, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("c", V953[1]);}) && (shen_is_type_js(V953[2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("#", V953[2][1]);}))))) ? ((function(CodePoint) {return new Shen_tco_obj(function() {return ((function(AfterCodePoint) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_$at$s, shen_tail_call(shen_n_$gt$string, shen_tail_call(shen_get_fn_js(shen_decimalise), CodePoint)))(shen_tail_call(shen_get_fn_js(shen_control_chars), AfterCodePoint)));});})(shen_tail_call(shen_get_fn_js(shen_after_codepoint), V953[2][2])))
;});})(shen_tail_call(shen_get_fn_js(shen_code_point), V953[2][2])))
 : ((shen_is_type_js(V953, shen_type_cons)) ? (shen_tail_call(shen_$at$s, V953[1])(shen_tail_call(shen_get_fn_js(shen_control_chars), V953[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_control_chars"])))));
}
shen_control_chars;

function shen_code_point(V956) {
  if (V956 == undefined) return shen_code_point;
  return (((shen_is_type_js(V956, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(";", V956[1]);}))) ? "" : (((shen_is_type_js(V956, shen_type_cons) && shen_tail_call(shen_tail_call(shen_element$question$, V956[1]), [shen_type_cons, "0", [shen_type_cons, "1", [shen_type_cons, "2", [shen_type_cons, "3", [shen_type_cons, "4", [shen_type_cons, "5", [shen_type_cons, "6", [shen_type_cons, "7", [shen_type_cons, "8", [shen_type_cons, "9", [shen_type_cons, "0", []]]]]]]]]]]]))) ? [shen_type_cons, V956[1], shen_tail_call(shen_get_fn_js(shen_code_point), V956[2])] : (shen_tail_call(shen_interror, "code point parse error ~A~%")([shen_tuple, V956, []]))));
}
shen_code_point;

function shen_after_codepoint(V961) {
  if (V961 == undefined) return shen_after_codepoint;
  return (((shen_empty$question$_js(V961))) ? [] : (((shen_is_type_js(V961, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(";", V961[1]);}))) ? V961[2] : ((shen_is_type_js(V961, shen_type_cons)) ? (shen_get_fn_js(shen_after_codepoint)(V961[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_after_codepoint"])))));
}
shen_after_codepoint;

function shen_decimalise(V962) {
  if (V962 == undefined) return shen_decimalise;
  return (shen_tail_call(shen_get_fn_js(shen_pre), shen_tail_call(shen_reverse, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V962)))(0));
}
shen_decimalise;

function shen_digits_$gt$integers(V967) {
  if (V967 == undefined) return shen_digits_$gt$integers;
  return (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("0", V967[1]);}))) ? [shen_type_cons, 0, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("1", V967[1]);}))) ? [shen_type_cons, 1, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("2", V967[1]);}))) ? [shen_type_cons, 2, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("3", V967[1]);}))) ? [shen_type_cons, 3, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("4", V967[1]);}))) ? [shen_type_cons, 4, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("5", V967[1]);}))) ? [shen_type_cons, 5, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("6", V967[1]);}))) ? [shen_type_cons, 6, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("7", V967[1]);}))) ? [shen_type_cons, 7, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("8", V967[1]);}))) ? [shen_type_cons, 8, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : (((shen_is_type_js(V967, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("9", V967[1]);}))) ? [shen_type_cons, 9, shen_tail_call(shen_get_fn_js(shen_digits_$gt$integers), V967[2])] : []))))))))));
}
shen_digits_$gt$integers;

function shen_$lt$sym$gt$(V968) {
  if (V968 == undefined) return shen_$lt$sym$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$alpha$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$alpha$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$alpha$gt$)), shen_intern_js(shen_tail_call(shen_snd, Parse$_$lt$alpha$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$alpha$gt$), V968))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$alpha$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$alpha$gt$);}))) ? shen_tail_call((function(Parse$_$lt$symchars$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$symchars$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$symchars$gt$)), shen_intern_js((shen_tail_call(shen_snd, Parse$_$lt$alpha$gt$) + shen_tail_call(shen_snd, Parse$_$lt$symchars$gt$)))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$symchars$gt$), Parse$_$lt$alpha$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$alpha$gt$), V968))
))
;
}
shen_$lt$sym$gt$;

function shen_$lt$symchars$gt$(V969) {
  if (V969 == undefined) return shen_$lt$symchars$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$symchar$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$symchar$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$symchar$gt$)), shen_tail_call(shen_snd, Parse$_$lt$symchar$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$symchar$gt$), V969))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$symchar$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$symchar$gt$);}))) ? shen_tail_call((function(Parse$_$lt$symchars$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$symchars$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$symchars$gt$)), (shen_tail_call(shen_snd, Parse$_$lt$symchar$gt$) + shen_tail_call(shen_snd, Parse$_$lt$symchars$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$symchars$gt$), Parse$_$lt$symchar$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$symchar$gt$), V969))
))
;
}
shen_$lt$symchars$gt$;

function shen_$lt$symchar$gt$(V970) {
  if (V970 == undefined) return shen_$lt$symchar$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$digit_$gt$string$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digit_$gt$string$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digit_$gt$string$gt$)), shen_tail_call(shen_snd, Parse$_$lt$digit_$gt$string$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digit_$gt$string$gt$), V970))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$alpha$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$alpha$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$alpha$gt$)), shen_tail_call(shen_snd, Parse$_$lt$alpha$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$alpha$gt$), V970))
))
;
}
shen_$lt$symchar$gt$;

function shen_$lt$digit_$gt$string$gt$(V971) {
  if (V971 == undefined) return shen_$lt$digit_$gt$string$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V971), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V971)[2]), shen_tail_call(shen_snd, V971)))), ((shen_tail_call(shen_get_fn_js(shen_digit_byte$question$), shen_tail_call(shen_fst, V971)[1])) ? shen_tail_call(shen_n_$gt$string, shen_tail_call(shen_fst, V971)[1]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$digit_$gt$string$gt$;

function shen_digit_byte$question$(V976) {
  if (V976 == undefined) return shen_digit_byte$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js(48, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(49, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(50, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(51, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(52, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(53, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(54, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(55, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(56, V976);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(57, V976);})) ? true : false))))))))));
}
shen_digit_byte$question$;

function shen_$lt$alpha$gt$(V977) {
  if (V977 == undefined) return shen_$lt$alpha$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V977), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V977)[2]), shen_tail_call(shen_snd, V977)))), shen_tail_call((function(S) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(S, shen_fail_obj);})) ? shen_fail_obj : S);});}), shen_tail_call(shen_get_fn_js(shen_symbol_byte_$gt$string), shen_tail_call(shen_fst, V977)[1]))
) : shen_fail_obj)))
;
}
shen_$lt$alpha$gt$;

function shen_symbol_byte_$gt$string(V978) {
  if (V978 == undefined) return shen_symbol_byte_$gt$string;
  return shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$symbolcodes$asterisk$"]), V978);
}
shen_symbol_byte_$gt$string;

function shen_$lt$str$gt$(V979) {
  if (V979 == undefined) return shen_$lt$str$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$dbq$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$dbq$gt$);}))) ? shen_tail_call((function(Parse$_$lt$strcontents$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$strcontents$gt$);}))) ? shen_tail_call((function(Parse$_$lt$dbq$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$dbq$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$dbq$gt$)), shen_tail_call(shen_snd, Parse$_$lt$strcontents$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$dbq$gt$), Parse$_$lt$strcontents$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$strcontents$gt$), Parse$_$lt$dbq$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$dbq$gt$), V979))
))
;
}
shen_$lt$str$gt$;

function shen_$lt$dbq$gt$(V980) {
  if (V980 == undefined) return shen_$lt$dbq$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V980), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V980)[2]), shen_tail_call(shen_snd, V980)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V980)[1], 34);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$dbq$gt$;

function shen_$lt$strcontents$gt$(V981) {
  if (V981 == undefined) return shen_$lt$strcontents$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V981))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$strc$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$strc$gt$);}))) ? shen_tail_call((function(Parse$_$lt$strcontents$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$strcontents$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$strcontents$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$strc$gt$), shen_tail_call(shen_snd, Parse$_$lt$strcontents$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$strcontents$gt$), Parse$_$lt$strc$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$strc$gt$), V981))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$backslash$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$backslash$gt$);}))) ? shen_tail_call((function(Parse$_$lt$byte$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$byte$gt$);}))) ? shen_tail_call((function(Parse$_$lt$strcontents$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$strcontents$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$strcontents$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$byte$gt$), shen_tail_call(shen_snd, Parse$_$lt$strcontents$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$strcontents$gt$), Parse$_$lt$byte$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$byte$gt$), Parse$_$lt$backslash$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$backslash$gt$), V981))
))
;
}
shen_$lt$strcontents$gt$;

function shen_$lt$byte$gt$(V982) {
  if (V982 == undefined) return shen_$lt$byte$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V982), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V982)[2]), shen_tail_call(shen_snd, V982)))), shen_tail_call(shen_n_$gt$string, shen_tail_call(shen_fst, V982)[1])) : shen_fail_obj)))
;
}
shen_$lt$byte$gt$;

function shen_$lt$strc$gt$(V983) {
  if (V983 == undefined) return shen_$lt$strc$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V983), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V983)[2]), shen_tail_call(shen_snd, V983)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V983)[1], 34);})) ? shen_fail_obj : shen_tail_call(shen_n_$gt$string, shen_tail_call(shen_fst, V983)[1]))) : shen_fail_obj)))
;
}
shen_$lt$strc$gt$;

function shen_$lt$backslash$gt$(V984) {
  if (V984 == undefined) return shen_$lt$backslash$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V984), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V984)[2]), shen_tail_call(shen_snd, V984)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V984)[1], 92);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$backslash$gt$;

function shen_$lt$number$gt$(V985) {
  if (V985 == undefined) return shen_$lt$number$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$digits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digits$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digits$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pre), shen_tail_call(shen_reverse, shen_tail_call(shen_snd, Parse$_$lt$digits$gt$))), 0)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digits$gt$), V985))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$predigits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$predigits$gt$);}))) ? shen_tail_call((function(Parse$_$lt$stop$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$stop$gt$);}))) ? shen_tail_call((function(Parse$_$lt$postdigits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$postdigits$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$postdigits$gt$)), (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pre), shen_tail_call(shen_reverse, shen_tail_call(shen_snd, Parse$_$lt$predigits$gt$))), 0) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_post), shen_tail_call(shen_snd, Parse$_$lt$postdigits$gt$)), 1))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$postdigits$gt$), Parse$_$lt$stop$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$stop$gt$), Parse$_$lt$predigits$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$predigits$gt$), V985))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$digits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digits$gt$);}))) ? shen_tail_call((function(Parse$_$lt$E$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$E$gt$);}))) ? shen_tail_call((function(Parse$_$lt$log10$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$log10$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$log10$gt$)), (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_expt), 10), shen_tail_call(shen_snd, Parse$_$lt$log10$gt$)) * shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pre), shen_tail_call(shen_reverse, shen_tail_call(shen_snd, Parse$_$lt$digits$gt$))), 0))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$log10$gt$), Parse$_$lt$E$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$E$gt$), Parse$_$lt$digits$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digits$gt$), V985))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$predigits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$predigits$gt$);}))) ? shen_tail_call((function(Parse$_$lt$stop$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$stop$gt$);}))) ? shen_tail_call((function(Parse$_$lt$postdigits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$postdigits$gt$);}))) ? shen_tail_call((function(Parse$_$lt$E$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$E$gt$);}))) ? shen_tail_call((function(Parse$_$lt$log10$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$log10$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$log10$gt$)), (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_expt), 10), shen_tail_call(shen_snd, Parse$_$lt$log10$gt$)) * (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pre), shen_tail_call(shen_reverse, shen_tail_call(shen_snd, Parse$_$lt$predigits$gt$))), 0) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_post), shen_tail_call(shen_snd, Parse$_$lt$postdigits$gt$)), 1)))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$log10$gt$), Parse$_$lt$E$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$E$gt$), Parse$_$lt$postdigits$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$postdigits$gt$), Parse$_$lt$stop$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$stop$gt$), Parse$_$lt$predigits$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$predigits$gt$), V985))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$plus$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$plus$gt$);}))) ? shen_tail_call((function(Parse$_$lt$number$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$number$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$number$gt$)), shen_tail_call(shen_snd, Parse$_$lt$number$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$number$gt$), Parse$_$lt$plus$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$plus$gt$), V985))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$minus$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$minus$gt$);}))) ? shen_tail_call((function(Parse$_$lt$number$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$number$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$number$gt$)), (0 - shen_tail_call(shen_snd, Parse$_$lt$number$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$number$gt$), Parse$_$lt$minus$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$minus$gt$), V985))
))
;
}
shen_$lt$number$gt$;

function shen_$lt$E$gt$(V986) {
  if (V986 == undefined) return shen_$lt$E$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V986), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(101, shen_tail_call(shen_fst, V986)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V986)[2]), shen_tail_call(shen_snd, V986)))), [shen_type_cons, 101, []]) : shen_fail_obj)))
;
}
shen_$lt$E$gt$;

function shen_$lt$log10$gt$(V987) {
  if (V987 == undefined) return shen_$lt$log10$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$digits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digits$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digits$gt$)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pre), shen_tail_call(shen_reverse, shen_tail_call(shen_snd, Parse$_$lt$digits$gt$))), 0)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digits$gt$), V987))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$minus$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$minus$gt$);}))) ? shen_tail_call((function(Parse$_$lt$digits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digits$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digits$gt$)), (0 - shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pre), shen_tail_call(shen_reverse, shen_tail_call(shen_snd, Parse$_$lt$digits$gt$))), 0))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digits$gt$), Parse$_$lt$minus$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$minus$gt$), V987))
))
;
}
shen_$lt$log10$gt$;

function shen_$lt$plus$gt$(V988) {
  if (V988 == undefined) return shen_$lt$plus$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V988), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V988)[2]), shen_tail_call(shen_snd, V988)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V988)[1], 43);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$plus$gt$;

function shen_$lt$stop$gt$(V989) {
  if (V989 == undefined) return shen_$lt$stop$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V989), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V989)[2]), shen_tail_call(shen_snd, V989)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V989)[1], 46);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$stop$gt$;

function shen_$lt$predigits$gt$(V990) {
  if (V990 == undefined) return shen_$lt$predigits$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), []) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V990))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$digits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digits$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digits$gt$)), shen_tail_call(shen_snd, Parse$_$lt$digits$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digits$gt$), V990))
))
;
}
shen_$lt$predigits$gt$;

function shen_$lt$postdigits$gt$(V991) {
  if (V991 == undefined) return shen_$lt$postdigits$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$digits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digits$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digits$gt$)), shen_tail_call(shen_snd, Parse$_$lt$digits$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digits$gt$), V991))
))
;
}
shen_$lt$postdigits$gt$;

function shen_$lt$digits$gt$(V992) {
  if (V992 == undefined) return shen_$lt$digits$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$digit$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digit$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digit$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$digit$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digit$gt$), V992))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$digit$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digit$gt$);}))) ? shen_tail_call((function(Parse$_$lt$digits$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$digits$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$digits$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$digit$gt$), shen_tail_call(shen_snd, Parse$_$lt$digits$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digits$gt$), Parse$_$lt$digit$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$digit$gt$), V992))
))
;
}
shen_$lt$digits$gt$;

function shen_$lt$digit$gt$(V993) {
  if (V993 == undefined) return shen_$lt$digit$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V993), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V993)[2]), shen_tail_call(shen_snd, V993)))), ((shen_tail_call(shen_get_fn_js(shen_digit_byte$question$), shen_tail_call(shen_fst, V993)[1])) ? shen_tail_call(shen_get_fn_js(shen_byte_$gt$digit), shen_tail_call(shen_fst, V993)[1]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$digit$gt$;

function shen_byte_$gt$digit(V994) {
  if (V994 == undefined) return shen_byte_$gt$digit;
  return ((shen_tail_call(function() {return shen_equal$question$_js(48, V994);})) ? 0 : ((shen_tail_call(function() {return shen_equal$question$_js(49, V994);})) ? 1 : ((shen_tail_call(function() {return shen_equal$question$_js(50, V994);})) ? 2 : ((shen_tail_call(function() {return shen_equal$question$_js(51, V994);})) ? 3 : ((shen_tail_call(function() {return shen_equal$question$_js(52, V994);})) ? 4 : ((shen_tail_call(function() {return shen_equal$question$_js(53, V994);})) ? 5 : ((shen_tail_call(function() {return shen_equal$question$_js(54, V994);})) ? 6 : ((shen_tail_call(function() {return shen_equal$question$_js(55, V994);})) ? 7 : ((shen_tail_call(function() {return shen_equal$question$_js(56, V994);})) ? 8 : ((shen_tail_call(function() {return shen_equal$question$_js(57, V994);})) ? 9 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_byte_$gt$digit"]))))))))))));
}
shen_byte_$gt$digit;

function shen_pre(V997) {
  if (V997 == undefined) return shen_pre;
  return (function lambda1557(V998) {return (V998 == undefined) ? lambda1557 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V997))) ? 0 : ((shen_is_type_js(V997, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_get_fn_js(shen_expt), 10), V998) * V997[1]) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pre), V997[2]), (V998 + 1))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_pre"]))));});});
}
shen_pre;

function shen_post(V1001) {
  if (V1001 == undefined) return shen_post;
  return (function lambda1558(V1002) {return (V1002 == undefined) ? lambda1558 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1001))) ? 0 : ((shen_is_type_js(V1001, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_get_fn_js(shen_expt), 10), (0 - V1002)) * V1001[1]) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_post), V1001[2]), (V1002 + 1))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_post"]))));});});
}
shen_post;

function shen_expt(V1005) {
  if (V1005 == undefined) return shen_expt;
  return (function lambda1559(V1006) {return (V1006 == undefined) ? lambda1559 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V1006);})) ? 1 : (((V1006 > 0)) ? (V1005 * shen_tail_call(shen_tail_call(shen_get_fn_js(shen_expt), V1005), (V1006 - 1))) : (1 * (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_expt), V1005), (V1006 + 1)) / V1005))));});});
}
shen_expt;

function shen_$lt$st$_input1$gt$(V1007) {
  if (V1007 == undefined) return shen_$lt$st$_input1$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), V1007))
))
;
}
shen_$lt$st$_input1$gt$;

function shen_$lt$st$_input2$gt$(V1008) {
  if (V1008 == undefined) return shen_$lt$st$_input2$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$st$_input$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$st$_input$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$st$_input$gt$)), shen_tail_call(shen_snd, Parse$_$lt$st$_input$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$st$_input$gt$), V1008))
))
;
}
shen_$lt$st$_input2$gt$;

function shen_$lt$comment$gt$(V1009) {
  if (V1009 == undefined) return shen_$lt$comment$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$backslash$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$backslash$gt$);}))) ? shen_tail_call((function(Parse$_$lt$times$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$times$gt$);}))) ? shen_tail_call((function(Parse$_$lt$any$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$any$gt$);}))) ? shen_tail_call((function(Parse$_$lt$times$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$times$gt$);}))) ? shen_tail_call((function(Parse$_$lt$backslash$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$backslash$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$backslash$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$backslash$gt$), Parse$_$lt$times$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$times$gt$), Parse$_$lt$any$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$any$gt$), Parse$_$lt$times$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$times$gt$), Parse$_$lt$backslash$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$backslash$gt$), V1009))
))
;
}
shen_$lt$comment$gt$;

function shen_$lt$times$gt$(V1010) {
  if (V1010 == undefined) return shen_$lt$times$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1010), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1010)[2]), shen_tail_call(shen_snd, V1010)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V1010)[1], 42);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$times$gt$;

function shen_$lt$any$gt$(V1011) {
  if (V1011 == undefined) return shen_$lt$any$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1011))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$blah$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$blah$gt$);}))) ? shen_tail_call((function(Parse$_$lt$any$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$any$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$any$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$any$gt$), Parse$_$lt$blah$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$blah$gt$), V1011))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$comment$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$comment$gt$);}))) ? shen_tail_call((function(Parse$_$lt$any$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$any$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$any$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$any$gt$), Parse$_$lt$comment$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$comment$gt$), V1011))
))
;
}
shen_$lt$any$gt$;

function shen_$lt$blah$gt$(V1012) {
  if (V1012 == undefined) return shen_$lt$blah$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1012), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1012)[2]), shen_tail_call(shen_snd, V1012)))), ((shen_tail_call(shen_get_fn_js(shen_end_of_comment$question$), shen_tail_call(shen_fst, V1012))) ? shen_fail_obj : [shen_type_symbol, "shen_skip"])) : shen_fail_obj)))
;
}
shen_$lt$blah$gt$;

function shen_end_of_comment$question$(V1019) {
  if (V1019 == undefined) return shen_end_of_comment$question$;
  return (((shen_is_type_js(V1019, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(42, V1019[1]);}) && (shen_is_type_js(V1019[2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(92, V1019[2][1]);}))))) ? true : false);
}
shen_end_of_comment$question$;

function shen_$lt$whitespaces$gt$(V1020) {
  if (V1020 == undefined) return shen_$lt$whitespaces$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$whitespace$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$whitespace$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$whitespace$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$whitespace$gt$), V1020))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$whitespace$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$whitespace$gt$);}))) ? shen_tail_call((function(Parse$_$lt$whitespaces$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$whitespaces$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$whitespaces$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$whitespaces$gt$), Parse$_$lt$whitespace$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$whitespace$gt$), V1020))
))
;
}
shen_$lt$whitespaces$gt$;

function shen_$lt$whitespace$gt$(V1021) {
  if (V1021 == undefined) return shen_$lt$whitespace$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1021), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1021)[2]), shen_tail_call(shen_snd, V1021)))), shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, 32);})) ? [shen_type_symbol, "shen_skip"] : ((shen_tail_call(function() {return shen_equal$question$_js(Case, 13);})) ? [shen_type_symbol, "shen_skip"] : ((shen_tail_call(function() {return shen_equal$question$_js(Case, 10);})) ? [shen_type_symbol, "shen_skip"] : ((shen_tail_call(function() {return shen_equal$question$_js(Case, 9);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj))));});}), shen_tail_call(shen_fst, V1021)[1])
) : shen_fail_obj)))
;
}
shen_$lt$whitespace$gt$;

function shen_cons$_form(V1022) {
  if (V1022 == undefined) return shen_cons$_form;
  return (((shen_empty$question$_js(V1022))) ? [] : (((shen_is_type_js(V1022, shen_type_cons) && (shen_is_type_js(V1022[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "bar$excl$"], V1022[2][1]);}) && (shen_is_type_js(V1022[2][2], shen_type_cons) && (shen_empty$question$_js(V1022[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, V1022[1], V1022[2][2]]] : ((shen_is_type_js(V1022, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, V1022[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), V1022[2]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_cons$_form"])))));
}
shen_cons$_form;

function shen_package_macro(V1025) {
  if (V1025 == undefined) return shen_package_macro;
  return (function lambda1560(V1026) {return (V1026 == undefined) ? lambda1560 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1025, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V1025[1]);}) && (shen_is_type_js(V1025[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "null"], V1025[2][1]);}) && shen_is_type_js(V1025[2][2], shen_type_cons)))))) ? (shen_tail_call(shen_append, V1025[2][2][2])(V1026)) : (((shen_is_type_js(V1025, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V1025[1]);}) && (shen_is_type_js(V1025[2], shen_type_cons) && shen_is_type_js(V1025[2][2], shen_type_cons))))) ? ((function(ListofExceptions) {return new Shen_tco_obj(function() {return ((function(Record) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_packageh), V1025[2][1]), ListofExceptions), V1025[2][2][2]))(V1026));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_record_exceptions), ListofExceptions), V1025[2][1])))
;});})(shen_tail_call(shen_eval_without_macros, V1025[2][2][1])))
 : [shen_type_cons, V1025, V1026]));});});
}
shen_package_macro;

function shen_record_exceptions(V1027) {
  if (V1027 == undefined) return shen_record_exceptions;
  return (function lambda1561(V1028) {return (V1028 == undefined) ? lambda1561 : new Shen_tco_obj(function() {return ((function(CurrExceptions) {return new Shen_tco_obj(function() {return ((function(AllExceptions) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V1028), [shen_type_symbol, "shen_external_symbols"]), AllExceptions)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"])));});})(shen_tail_call(shen_tail_call(shen_union, V1027), CurrExceptions)))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V1028), [shen_type_symbol, "shen_external_symbols"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return [];})))
;});});
}
shen_record_exceptions;

function shen_packageh(V1037) {
  if (V1037 == undefined) return shen_packageh;
  return (function lambda1563(V1038) {return (V1038 == undefined) ? lambda1563 : new Shen_tco_obj(function() {return (function lambda1562(V1039) {return (V1039 == undefined) ? lambda1562 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1039, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_packageh), V1037), V1038), V1039[1]), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_packageh), V1037), V1038), V1039[2])] : (((shen_tail_call(shen_get_fn_js(shen_sysfunc$question$), V1039) || (shen_tail_call(shen_variable$question$, V1039) || (shen_tail_call(shen_tail_call(shen_element$question$, V1039), V1038) || (shen_tail_call(shen_get_fn_js(shen_doubleunderline$question$), V1039) || shen_tail_call(shen_get_fn_js(shen_singleunderline$question$), V1039)))))) ? V1039 : (((shen_is_type_js(V1039, shen_type_symbol) && (!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_prefix$question$), [shen_type_cons, "s", [shen_type_cons, "h", [shen_type_cons, "e", [shen_type_cons, "n", [shen_type_cons, "-", []]]]]]), shen_tail_call(shen_explode, V1039))))) ? (shen_tail_call(shen_concat, V1037)(V1039)) : V1039)));});});});});
}
shen_packageh;



//## FILE js/prolog.js

;

function shen_$lt$defprolog$gt$(V1124) {
  if (V1124 == undefined) return shen_$lt$defprolog$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$predicate$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$predicate$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$clauses$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clauses$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$clauses$asterisk$$gt$)), shen_tail_call(shen_get_fn_js(shen_prolog_$gt$shen), shen_tail_call(shen_tail_call(shen_map, (function lambda1454(X) {return (X == undefined) ? lambda1454 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_insert_predicate), shen_tail_call(shen_snd, Parse$_$lt$predicate$asterisk$$gt$))(X));});})), shen_tail_call(shen_snd, Parse$_$lt$clauses$asterisk$$gt$)))[1]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clauses$asterisk$$gt$), Parse$_$lt$predicate$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$predicate$asterisk$$gt$), V1124))
))
;
}
shen_$lt$defprolog$gt$;

function shen_prolog_error(V1125) {
  if (V1125 == undefined) return shen_prolog_error;
  return (function lambda1455(V1126) {return (V1126 == undefined) ? lambda1455 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "prolog syntax error in ~A here:~%~% ~A~%")([shen_tuple, V1125, [shen_tuple, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), 50), V1126), []]]));});});
}
shen_prolog_error;

function shen_next_50(V1131) {
  if (V1131 == undefined) return shen_next_50;
  return (function lambda1456(V1132) {return (V1132 == undefined) ? lambda1456 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1132))) ? "" : ((shen_tail_call(function() {return shen_equal$question$_js(0, V1131);})) ? "" : ((shen_is_type_js(V1132, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_decons_string), V1132[1]) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_next_50), (V1131 - 1)), V1132[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_next_50"])))));});});
}
shen_next_50;

function shen_decons_string(V1133) {
  if (V1133 == undefined) return shen_decons_string;
  return (((shen_is_type_js(V1133, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1133[1]);}) && (shen_is_type_js(V1133[2], shen_type_cons) && (shen_is_type_js(V1133[2][2], shen_type_cons) && (shen_empty$question$_js(V1133[2][2][2]))))))) ? (shen_tail_call(shen_intmake_string, "~S ")([shen_tuple, shen_tail_call(shen_get_fn_js(shen_eval_cons), V1133), []])) : (shen_tail_call(shen_intmake_string, "~R ")([shen_tuple, V1133, []])));
}
shen_decons_string;

function shen_insert_predicate(V1134) {
  if (V1134 == undefined) return shen_insert_predicate;
  return (function lambda1457(V1135) {return (V1135 == undefined) ? lambda1457 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1135, shen_type_cons) && (shen_is_type_js(V1135[2], shen_type_cons) && (shen_empty$question$_js(V1135[2][2]))))) ? [shen_type_cons, [shen_type_cons, V1134, V1135[1]], [shen_type_cons, [shen_type_symbol, "$colon$_"], V1135[2]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_insert_predicate"])));});});
}
shen_insert_predicate;

function shen_$lt$predicate$asterisk$$gt$(V1136) {
  if (V1136 == undefined) return shen_$lt$predicate$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1136), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1136)[2]), shen_tail_call(shen_snd, V1136)))), shen_tail_call(shen_fst, V1136)[1]) : shen_fail_obj)))
;
}
shen_$lt$predicate$asterisk$$gt$;

function shen_$lt$clauses$asterisk$$gt$(V1137) {
  if (V1137 == undefined) return shen_$lt$clauses$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1137))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$clause$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clause$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$clauses$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$clauses$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$clauses$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$clause$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$clauses$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clauses$asterisk$$gt$), Parse$_$lt$clause$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$clause$asterisk$$gt$), V1137))
))
;
}
shen_$lt$clauses$asterisk$$gt$;

function shen_$lt$clause$asterisk$$gt$(V1138) {
  if (V1138 == undefined) return shen_$lt$clause$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$head$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$head$asterisk$$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$__"], shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$body$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$body$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$end$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$end$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$end$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$body$asterisk$$gt$), []]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$end$asterisk$$gt$), Parse$_$lt$body$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$body$asterisk$$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$head$asterisk$$gt$), V1138))
))
;
}
shen_$lt$clause$asterisk$$gt$;

function shen_$lt$head$asterisk$$gt$(V1139) {
  if (V1139 == undefined) return shen_$lt$head$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1139))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$term$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$term$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$head$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$head$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$head$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$term$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$head$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$head$asterisk$$gt$), Parse$_$lt$term$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$term$asterisk$$gt$), V1139))
))
;
}
shen_$lt$head$asterisk$$gt$;

function shen_$lt$term$asterisk$$gt$(V1140) {
  if (V1140 == undefined) return shen_$lt$term$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1140), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1140)[2]), shen_tail_call(shen_snd, V1140)))), ((((!shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$__"], shen_tail_call(shen_fst, V1140)[1]);})) && shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), shen_tail_call(shen_fst, V1140)[1]))) ? shen_tail_call(shen_get_fn_js(shen_eval_cons), shen_tail_call(shen_fst, V1140)[1]) : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$term$asterisk$$gt$;

function shen_legitimate_term$question$(V1145) {
  if (V1145 == undefined) return shen_legitimate_term$question$;
  return (((shen_is_type_js(V1145, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1145[1]);}) && (shen_is_type_js(V1145[2], shen_type_cons) && (shen_is_type_js(V1145[2][2], shen_type_cons) && (shen_empty$question$_js(V1145[2][2][2]))))))) ? (shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), V1145[2][1]) && shen_tail_call(shen_get_fn_js(shen_legitimate_term$question$), V1145[2][2][1])) : (((shen_is_type_js(V1145, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1145[1]);}) && (shen_is_type_js(V1145[2], shen_type_cons) && (shen_is_type_js(V1145[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1145[2][2][1]);}) && (shen_empty$question$_js(V1145[2][2][2])))))))) ? (shen_get_fn_js(shen_legitimate_term$question$)(V1145[2][1])) : (((shen_is_type_js(V1145, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1145[1]);}) && (shen_is_type_js(V1145[2], shen_type_cons) && (shen_is_type_js(V1145[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1145[2][2][1]);}) && (shen_empty$question$_js(V1145[2][2][2])))))))) ? (shen_get_fn_js(shen_legitimate_term$question$)(V1145[2][1])) : ((shen_is_type_js(V1145, shen_type_cons)) ? false : true))));
}
shen_legitimate_term$question$;

function shen_eval_cons(V1146) {
  if (V1146 == undefined) return shen_eval_cons;
  return (((shen_is_type_js(V1146, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V1146[1]);}) && (shen_is_type_js(V1146[2], shen_type_cons) && (shen_is_type_js(V1146[2][2], shen_type_cons) && (shen_empty$question$_js(V1146[2][2][2]))))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_eval_cons), V1146[2][1]), shen_tail_call(shen_get_fn_js(shen_eval_cons), V1146[2][2][1])] : (((shen_is_type_js(V1146, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1146[1]);}) && (shen_is_type_js(V1146[2], shen_type_cons) && (shen_is_type_js(V1146[2][2], shen_type_cons) && (shen_empty$question$_js(V1146[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_eval_cons), V1146[2][1]), V1146[2][2]]] : V1146));
}
shen_eval_cons;

function shen_$lt$body$asterisk$$gt$(V1147) {
  if (V1147 == undefined) return shen_$lt$body$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), shen_tail_call(shen_snd, Parse$_$lt$e$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V1147))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$literal$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$literal$asterisk$$gt$);}))) ? shen_tail_call((function(Parse$_$lt$body$asterisk$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$body$asterisk$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$body$asterisk$$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$literal$asterisk$$gt$), shen_tail_call(shen_snd, Parse$_$lt$body$asterisk$$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$body$asterisk$$gt$), Parse$_$lt$literal$asterisk$$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$literal$asterisk$$gt$), V1147))
))
;
}
shen_$lt$body$asterisk$$gt$;

function shen_$lt$literal$asterisk$$gt$(V1148) {
  if (V1148 == undefined) return shen_$lt$literal$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1148), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1148)[2]), shen_tail_call(shen_snd, V1148)))), ((shen_is_type_js(shen_tail_call(shen_fst, V1148)[1], shen_type_cons)) ? shen_tail_call(shen_fst, V1148)[1] : shen_fail_obj)) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V1148), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$excl$"], shen_tail_call(shen_fst, V1148)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1148)[2]), shen_tail_call(shen_snd, V1148)))), [shen_type_cons, [shen_type_symbol, "cut"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], []]]) : shen_fail_obj)))
;
}
shen_$lt$literal$asterisk$$gt$;

function shen_$lt$end$asterisk$$gt$(V1149) {
  if (V1149 == undefined) return shen_$lt$end$asterisk$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(((shen_is_type_js(shen_tail_call(shen_fst, V1149), shen_type_cons)) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V1149)[2]), shen_tail_call(shen_snd, V1149)))), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_fst, V1149)[1], [shen_type_symbol, "$sc$"]);})) ? [shen_type_symbol, "shen_skip"] : shen_fail_obj)) : shen_fail_obj)))
;
}
shen_$lt$end$asterisk$$gt$;

function shen_cut(V1150) {
  if (V1150 == undefined) return shen_cut;
  return (function lambda1459(V1151) {return (V1151 == undefined) ? lambda1459 : new Shen_tco_obj(function() {return (function lambda1458(V1152) {return (V1152 == undefined) ? lambda1458 : new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, false);})) ? V1150 : Result);});})(shen_tail_call(V1152)))
;});});});});
}
shen_cut;

function shen_insert$_modes(V1153) {
  if (V1153 == undefined) return shen_insert$_modes;
  return (((shen_is_type_js(V1153, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1153[1]);}) && (shen_is_type_js(V1153[2], shen_type_cons) && (shen_is_type_js(V1153[2][2], shen_type_cons) && (shen_empty$question$_js(V1153[2][2][2]))))))) ? V1153 : (((shen_empty$question$_js(V1153))) ? [] : ((shen_is_type_js(V1153, shen_type_cons)) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1153[1], [shen_type_cons, [shen_type_symbol, "$plus$"], []]]], [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_modes), V1153[2]), [shen_type_cons, [shen_type_symbol, "_"], []]]]] : V1153)));
}
shen_insert$_modes;

function shen_s_prolog(V1154) {
  if (V1154 == undefined) return shen_s_prolog;
  return (shen_tail_call(shen_map, (function lambda1460(V1155) {return (V1155 == undefined) ? lambda1460 : new Shen_tco_obj(function() {return (shen_eval(V1155));});}))(shen_tail_call(shen_get_fn_js(shen_prolog_$gt$shen), V1154)));
}
shen_s_prolog;

function shen_prolog_$gt$shen(V1156) {
  if (V1156 == undefined) return shen_prolog_$gt$shen;
  return (shen_tail_call(shen_map, (function lambda1461(V1157) {return (V1157 == undefined) ? lambda1461 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_compile$_prolog$_procedure)(V1157));});}))(shen_tail_call(shen_get_fn_js(shen_group$_clauses), shen_tail_call(shen_tail_call(shen_map, (function lambda1462(V1158) {return (V1158 == undefined) ? lambda1462 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_s_prolog$_clause)(V1158));});})), shen_tail_call(shen_tail_call(shen_mapcan, (function lambda1463(V1159) {return (V1159 == undefined) ? lambda1463 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_head$_abstraction)(V1159));});})), V1156)))));
}
shen_prolog_$gt$shen;

function shen_s_prolog$_clause(V1160) {
  if (V1160 == undefined) return shen_s_prolog$_clause;
  return (((shen_is_type_js(V1160, shen_type_cons) && (shen_is_type_js(V1160[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1160[2][1]);}) && (shen_is_type_js(V1160[2][2], shen_type_cons) && (shen_empty$question$_js(V1160[2][2][2]))))))) ? [shen_type_cons, V1160[1], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_map, (function lambda1464(V1161) {return (V1161 == undefined) ? lambda1464 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_s_prolog$_literal)(V1161));});})), V1160[2][2][1]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_s_prolog$_clause"])));
}
shen_s_prolog$_clause;

function shen_head$_abstraction(V1162) {
  if (V1162 == undefined) return shen_head$_abstraction;
  return (((shen_is_type_js(V1162, shen_type_cons) && (shen_is_type_js(V1162[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1162[2][1]);}) && (shen_is_type_js(V1162[2][2], shen_type_cons) && ((shen_empty$question$_js(V1162[2][2][2])) && (shen_tail_call(shen_get_fn_js(shen_complexity$_head), V1162[1]) < shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$maxcomplexity$asterisk$"])))))))) ? [shen_type_cons, V1162, []] : (((shen_is_type_js(V1162, shen_type_cons) && (shen_is_type_js(V1162[1], shen_type_cons) && (shen_is_type_js(V1162[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1162[2][1]);}) && (shen_is_type_js(V1162[2][2], shen_type_cons) && (shen_empty$question$_js(V1162[2][2][2])))))))) ? ((function(Terms) {return new Shen_tco_obj(function() {return ((function(XTerms) {return new Shen_tco_obj(function() {return ((function(Literal) {return new Shen_tco_obj(function() {return ((function(Clause) {return new Shen_tco_obj(function() {return [shen_type_cons, Clause, []];});})([shen_type_cons, [shen_type_cons, V1162[1][1], Terms], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, Literal, V1162[2][2][1]], []]]]))
;});})([shen_type_cons, [shen_type_symbol, "unify"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), Terms), [shen_type_cons, XTerms, []]]]))
;});})(shen_tail_call(shen_get_fn_js(shen_rcons$_form), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1162[1][2]))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1465(Y) {return (Y == undefined) ? lambda1465 : new Shen_tco_obj(function() {return (shen_gensym([shen_type_symbol, "V"]));});})), V1162[1][2])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_head$_abstraction"]))));
}
shen_head$_abstraction;

function shen_complexity$_head(V1167) {
  if (V1167 == undefined) return shen_complexity$_head;
  return ((shen_is_type_js(V1167, shen_type_cons)) ? (shen_get_fn_js(shen_product)(shen_tail_call(shen_tail_call(shen_map, (function lambda1466(V1168) {return (V1168 == undefined) ? lambda1466 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_complexity)(V1168));});})), V1167[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_complexity$_head"])));
}
shen_complexity$_head;

function shen_complexity(V1176) {
  if (V1176 == undefined) return shen_complexity;
  return (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[2][1][1]);}) && (shen_is_type_js(V1176[2][1][2], shen_type_cons) && (shen_is_type_js(V1176[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1176[2][1][2][2][2])) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_empty$question$_js(V1176[2][2][2])))))))))))) ? (shen_get_fn_js(shen_complexity)(V1176[2][1])) : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][1], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2]))))))))) ? (2 * (shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][1], V1176[2][2]]]) * shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][2], V1176[2][2]]]))) : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][1], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2]))))))))) ? (shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][1], V1176[2][2]]]) * shen_tail_call(shen_get_fn_js(shen_complexity), [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176[2][1][2], V1176[2][2]]])) : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && ((shen_empty$question$_js(V1176[2][2][2])) && shen_tail_call(shen_variable$question$, V1176[2][1]))))))) ? 1 : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2])))))))) ? 2 : (((shen_is_type_js(V1176, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1176[1]);}) && (shen_is_type_js(V1176[2], shen_type_cons) && (shen_is_type_js(V1176[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1176[2][2][1]);}) && (shen_empty$question$_js(V1176[2][2][2])))))))) ? 1 : (shen_get_fn_js(shen_complexity)([shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1176, [shen_type_cons, [shen_type_symbol, "$plus$"], []]]]))))))));
}
shen_complexity;

function shen_product(V1177) {
  if (V1177 == undefined) return shen_product;
  return (((shen_empty$question$_js(V1177))) ? 1 : ((shen_is_type_js(V1177, shen_type_cons)) ? (V1177[1] * shen_tail_call(shen_get_fn_js(shen_product), V1177[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_product"]))));
}
shen_product;

function shen_s_prolog$_literal(V1178) {
  if (V1178 == undefined) return shen_s_prolog$_literal;
  return (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_is_type_js(V1178[2][2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, V1178[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1178[2][2][1]), []]]] : (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "when"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "fwhen"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1178[2][1]), []]] : (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "bind"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_is_type_js(V1178[2][2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, V1178[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1178[2][2][1]), []]]] : (((shen_is_type_js(V1178, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fwhen"], V1178[1]);}) && (shen_is_type_js(V1178[2], shen_type_cons) && (shen_empty$question$_js(V1178[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "fwhen"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1178[2][1]), []]] : ((shen_is_type_js(V1178, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_m$_prolog$_to$_s_prolog$_predicate), V1178[1]), V1178[2]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_s_prolog$_literal"])))))));
}
shen_s_prolog$_literal;

function shen_insert$_deref(V1179) {
  if (V1179 == undefined) return shen_insert$_deref;
  return ((shen_tail_call(shen_variable$question$, V1179)) ? [shen_type_cons, [shen_type_symbol, "shen_deref"], [shen_type_cons, V1179, [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : ((shen_is_type_js(V1179, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1179[1]), shen_tail_call(shen_get_fn_js(shen_insert$_deref), V1179[2])] : V1179));
}
shen_insert$_deref;

function shen_insert$_lazyderef(V1180) {
  if (V1180 == undefined) return shen_insert$_lazyderef;
  return ((shen_tail_call(shen_variable$question$, V1180)) ? [shen_type_cons, [shen_type_symbol, "shen_lazyderef"], [shen_type_cons, V1180, [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : ((shen_is_type_js(V1180, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1180[1]), shen_tail_call(shen_get_fn_js(shen_insert$_lazyderef), V1180[2])] : V1180));
}
shen_insert$_lazyderef;

function shen_m$_prolog$_to$_s_prolog$_predicate(V1181) {
  if (V1181 == undefined) return shen_m$_prolog$_to$_s_prolog$_predicate;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V1181);})) ? [shen_type_symbol, "unify"] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$$excl$"], V1181);})) ? [shen_type_symbol, "unify$excl$"] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$$eq$"], V1181);})) ? [shen_type_symbol, "identical"] : V1181)));
}
shen_m$_prolog$_to$_s_prolog$_predicate;

function shen_group$_clauses(V1182) {
  if (V1182 == undefined) return shen_group$_clauses;
  return (((shen_empty$question$_js(V1182))) ? [] : ((shen_is_type_js(V1182, shen_type_cons)) ? ((function(Group) {return new Shen_tco_obj(function() {return ((function(Rest) {return new Shen_tco_obj(function() {return [shen_type_cons, Group, shen_tail_call(shen_get_fn_js(shen_group$_clauses), Rest)];});})(shen_tail_call(shen_tail_call(shen_difference, V1182), Group)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_collect), (function lambda1467(X) {return (X == undefined) ? lambda1467 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_same$_predicate$question$), V1182[1])(X));});})), V1182)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_group$_clauses"]))));
}
shen_group$_clauses;

function shen_collect(V1185) {
  if (V1185 == undefined) return shen_collect;
  return (function lambda1468(V1186) {return (V1186 == undefined) ? lambda1468 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1186))) ? [] : ((shen_is_type_js(V1186, shen_type_cons)) ? ((shen_tail_call(shen_get_fn_js(V1185), V1186[1])) ? [shen_type_cons, V1186[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_collect), V1185), V1186[2])] : (shen_tail_call(shen_get_fn_js(shen_collect), V1185)(V1186[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_collect"]))));});});
}
shen_collect;

function shen_same$_predicate$question$(V1203) {
  if (V1203 == undefined) return shen_same$_predicate$question$;
  return (function lambda1469(V1204) {return (V1204 == undefined) ? lambda1469 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1203, shen_type_cons) && (shen_is_type_js(V1203[1], shen_type_cons) && (shen_is_type_js(V1204, shen_type_cons) && shen_is_type_js(V1204[1], shen_type_cons))))) ? shen_equal$question$_js(V1203[1][1], V1204[1][1]) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_same$_predicate$question$"])));});});
}
shen_same$_predicate$question$;

function shen_compile$_prolog$_procedure(V1205) {
  if (V1205 == undefined) return shen_compile$_prolog$_procedure;
  return ((function(F) {return new Shen_tco_obj(function() {return ((function(Shen) {return new Shen_tco_obj(function() {return Shen;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_clauses_to_shen), F), V1205)))
;});})(shen_tail_call(shen_get_fn_js(shen_procedure$_name), V1205)))
;
}
shen_compile$_prolog$_procedure;

function shen_procedure$_name(V1218) {
  if (V1218 == undefined) return shen_procedure$_name;
  return (((shen_is_type_js(V1218, shen_type_cons) && (shen_is_type_js(V1218[1], shen_type_cons) && shen_is_type_js(V1218[1][1], shen_type_cons)))) ? V1218[1][1][1] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_procedure$_name"])));
}
shen_procedure$_name;

function shen_clauses_to_shen(V1219) {
  if (V1219 == undefined) return shen_clauses_to_shen;
  return (function lambda1474(V1220) {return (V1220 == undefined) ? lambda1474 : new Shen_tco_obj(function() {return ((function(Linear) {return new Shen_tco_obj(function() {return ((function(Arity) {return new Shen_tco_obj(function() {return ((function(Parameters) {return new Shen_tco_obj(function() {return ((function(AUM$_instructions) {return new Shen_tco_obj(function() {return ((function(Code) {return new Shen_tco_obj(function() {return ((function(ShenDef) {return new Shen_tco_obj(function() {return ShenDef;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V1219, shen_tail_call(shen_tail_call(shen_append, Parameters), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, [shen_type_symbol, "ProcessN"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, Code, []]]))]]))
;});})(shen_tail_call(shen_get_fn_js(shen_catch_cut), shen_tail_call(shen_get_fn_js(shen_nest_disjunct), shen_tail_call(shen_tail_call(shen_map, (function lambda1473(V1223) {return (V1223 == undefined) ? lambda1473 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_aum$_to$_shen)(V1223));});})), AUM$_instructions)))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1472(X) {return (X == undefined) ? lambda1472 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_aum), X)(Parameters));});})), Linear)))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), Arity)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_prolog_aritycheck), V1219), shen_tail_call(shen_tail_call(shen_map, (function lambda1471(V1222) {return (V1222 == undefined) ? lambda1471 : new Shen_tco_obj(function() {return (shen_head(V1222));});})), V1220))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1470(V1221) {return (V1221 == undefined) ? lambda1470 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_linearise_clause)(V1221));});})), V1220)))
;});});
}
shen_clauses_to_shen;

function shen_catch_cut(V1224) {
  if (V1224 == undefined) return shen_catch_cut;
  return (((!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), [shen_type_symbol, "cut"]), V1224))) ? V1224 : [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_catchpoint"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_cutpoint"], [shen_type_cons, [shen_type_symbol, "Throwcontrol"], [shen_type_cons, V1224, []]]], []]]]]);
}
shen_catch_cut;

function shen_catchpoint() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$catch$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$catch$asterisk$"])));}
shen_catchpoint;

function shen_cutpoint(V1229) {
  if (V1229 == undefined) return shen_cutpoint;
  return (function lambda1475(V1230) {return (V1230 == undefined) ? lambda1475 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1230, V1229);})) ? false : V1230);});});
}
shen_cutpoint;

function shen_nest_disjunct(V1232) {
  if (V1232 == undefined) return shen_nest_disjunct;
  return (((shen_is_type_js(V1232, shen_type_cons) && (shen_empty$question$_js(V1232[2])))) ? V1232[1] : ((shen_is_type_js(V1232, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_lisp_or), V1232[1])(shen_tail_call(shen_get_fn_js(shen_nest_disjunct), V1232[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_nest_disjunct"]))));
}
shen_nest_disjunct;

function shen_lisp_or(V1233) {
  if (V1233 == undefined) return shen_lisp_or;
  return (function lambda1476(V1234) {return (V1234 == undefined) ? lambda1476 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Case"], [shen_type_cons, V1233, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "Case"], [shen_type_cons, false, []]]], [shen_type_cons, V1234, [shen_type_cons, [shen_type_symbol, "Case"], []]]]], []]]]];});});
}
shen_lisp_or;

function shen_prolog_aritycheck(V1237) {
  if (V1237 == undefined) return shen_prolog_aritycheck;
  return (function lambda1477(V1238) {return (V1238 == undefined) ? lambda1477 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1238, shen_type_cons) && (shen_empty$question$_js(V1238[2])))) ? (shen_tail_call(shen_length, V1238[1]) - 1) : (((shen_is_type_js(V1238, shen_type_cons) && shen_is_type_js(V1238[2], shen_type_cons))) ? ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_length, V1238[1]), shen_tail_call(shen_length, V1238[2][1]));})) ? (shen_tail_call(shen_get_fn_js(shen_prolog_aritycheck), V1237)(V1238[2])) : (shen_tail_call(shen_interror, "arity error in prolog procedure ~A~%")([shen_tuple, [shen_type_cons, V1237, []], []]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_prolog_aritycheck"]))));});});
}
shen_prolog_aritycheck;

function shen_linearise_clause(V1239) {
  if (V1239 == undefined) return shen_linearise_clause;
  return (((shen_is_type_js(V1239, shen_type_cons) && (shen_is_type_js(V1239[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1239[2][1]);}) && (shen_is_type_js(V1239[2][2], shen_type_cons) && (shen_empty$question$_js(V1239[2][2][2]))))))) ? ((function(Linear) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_clause$_form)(Linear));});})(shen_tail_call(shen_get_fn_js(shen_linearise), [shen_type_cons, V1239[1], V1239[2][2]])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_linearise_clause"])));
}
shen_linearise_clause;

function shen_clause$_form(V1240) {
  if (V1240 == undefined) return shen_clause$_form;
  return (((shen_is_type_js(V1240, shen_type_cons) && (shen_is_type_js(V1240[2], shen_type_cons) && (shen_empty$question$_js(V1240[2][2]))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_explicit$_modes), V1240[1]), [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cf$_help), V1240[2][1]), []]]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_clause$_form"])));
}
shen_clause$_form;

function shen_explicit$_modes(V1241) {
  if (V1241 == undefined) return shen_explicit$_modes;
  return ((shen_is_type_js(V1241, shen_type_cons)) ? [shen_type_cons, V1241[1], shen_tail_call(shen_tail_call(shen_map, (function lambda1478(V1242) {return (V1242 == undefined) ? lambda1478 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_em$_help)(V1242));});})), V1241[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_explicit$_modes"])));
}
shen_explicit$_modes;

function shen_em$_help(V1243) {
  if (V1243 == undefined) return shen_em$_help;
  return (((shen_is_type_js(V1243, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1243[1]);}) && (shen_is_type_js(V1243[2], shen_type_cons) && (shen_is_type_js(V1243[2][2], shen_type_cons) && (shen_empty$question$_js(V1243[2][2][2]))))))) ? V1243 : [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, V1243, [shen_type_cons, [shen_type_symbol, "$plus$"], []]]]);
}
shen_em$_help;

function shen_cf$_help(V1244) {
  if (V1244 == undefined) return shen_cf$_help;
  return (((shen_is_type_js(V1244, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V1244[1]);}) && (shen_is_type_js(V1244[2], shen_type_cons) && (shen_is_type_js(V1244[2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$eq$"], V1244[2][1][1]);}) && (shen_is_type_js(V1244[2][1][2], shen_type_cons) && (shen_is_type_js(V1244[2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1244[2][1][2][2][2])) && (shen_is_type_js(V1244[2][2], shen_type_cons) && (shen_empty$question$_js(V1244[2][2][2])))))))))))) ? [shen_type_cons, [shen_type_cons, ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$occurs$asterisk$"])) ? [shen_type_symbol, "unify$excl$"] : [shen_type_symbol, "unify"]), V1244[2][1][2]], shen_tail_call(shen_get_fn_js(shen_cf$_help), V1244[2][2][1])] : V1244);
}
shen_cf$_help;

function shen_occurs_check(V1249) {
  if (V1249 == undefined) return shen_occurs_check;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1249);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$occurs$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1249);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$occurs$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "occurs-check expects + or -~%")([]))));
}
shen_occurs_check;

function shen_aum(V1250) {
  if (V1250 == undefined) return shen_aum;
  return (function lambda1479(V1251) {return (V1251 == undefined) ? lambda1479 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1250, shen_type_cons) && (shen_is_type_js(V1250[1], shen_type_cons) && (shen_is_type_js(V1250[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$_"], V1250[2][1]);}) && (shen_is_type_js(V1250[2][2], shen_type_cons) && (shen_empty$question$_js(V1250[2][2][2])))))))) ? ((function(MuApplication) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), MuApplication)([shen_type_symbol, "$plus$"]));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make$_mu$_application), [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1250[1][2], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_continuation$_call), V1250[1][2]), V1250[2][2][1]), []]]]), V1251)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_aum"])));});});
}
shen_aum;

function shen_continuation$_call(V1252) {
  if (V1252 == undefined) return shen_continuation$_call;
  return (function lambda1480(V1253) {return (V1253 == undefined) ? lambda1480 : new Shen_tco_obj(function() {return ((function(VTerms) {return new Shen_tco_obj(function() {return ((function(VBody) {return new Shen_tco_obj(function() {return ((function(Free) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cc$_help), Free)(V1253));});})(shen_tail_call(shen_tail_call(shen_remove, [shen_type_symbol, "Throwcontrol"]), shen_tail_call(shen_tail_call(shen_difference, VBody), VTerms))))
;});})(shen_tail_call(shen_get_fn_js(shen_extract$_vars), V1253)))
;});})([shen_type_cons, [shen_type_symbol, "ProcessN"], shen_tail_call(shen_get_fn_js(shen_extract$_vars), V1252)]))
;});});
}
shen_continuation$_call;

function shen_remove(V1256) {
  if (V1256 == undefined) return shen_remove;
  return (function lambda1481(V1257) {return (V1257 == undefined) ? lambda1481 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1257))) ? [] : (((shen_is_type_js(V1257, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V1257[1], V1256);}))) ? (shen_tail_call(shen_remove, V1257[1])(V1257[2])) : ((shen_is_type_js(V1257, shen_type_cons)) ? [shen_type_cons, V1257[1], shen_tail_call(shen_tail_call(shen_remove, V1256), V1257[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "remove"])))));});});
}
shen_remove;

function shen_cc$_help(V1259) {
  if (V1259 == undefined) return shen_cc$_help;
  return (function lambda1482(V1260) {return (V1260 == undefined) ? lambda1482 : new Shen_tco_obj(function() {return ((((shen_empty$question$_js(V1259)) && (shen_empty$question$_js(V1260)))) ? [shen_type_cons, [shen_type_symbol, "shen_pop"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_stack"], []]]] : (((shen_empty$question$_js(V1260))) ? [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V1259, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_pop"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_stack"], []]]], []]]]]]]]] : (((shen_empty$question$_js(V1259))) ? [shen_type_cons, [shen_type_symbol, "call"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_continuation"], [shen_type_cons, V1260, []]]]] : [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V1259, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "call"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_continuation"], [shen_type_cons, V1260, []]]]], []]]]]]]]])));});});
}
shen_cc$_help;

function shen_make$_mu$_application(V1261) {
  if (V1261 == undefined) return shen_make$_mu$_application;
  return (function lambda1483(V1262) {return (V1262 == undefined) ? lambda1483 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1261, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1261[1]);}) && (shen_is_type_js(V1261[2], shen_type_cons) && ((shen_empty$question$_js(V1261[2][1])) && (shen_is_type_js(V1261[2][2], shen_type_cons) && ((shen_empty$question$_js(V1261[2][2][2])) && (shen_empty$question$_js(V1262))))))))) ? V1261[2][2][1] : (((shen_is_type_js(V1261, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1261[1]);}) && (shen_is_type_js(V1261[2], shen_type_cons) && (shen_is_type_js(V1261[2][1], shen_type_cons) && (shen_is_type_js(V1261[2][2], shen_type_cons) && ((shen_empty$question$_js(V1261[2][2][2])) && shen_is_type_js(V1262, shen_type_cons)))))))) ? [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1261[2][1][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make$_mu$_application), [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1261[2][1][2], V1261[2][2]]]), V1262[2]), []]]], [shen_type_cons, V1262[1], []]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_make$_mu$_application"]))));});});
}
shen_make$_mu$_application;

function shen_mu$_reduction(V1269) {
  if (V1269 == undefined) return shen_mu$_reduction;
  return (function lambda1484(V1270) {return (V1270 == undefined) ? lambda1484 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1269[1][2][1][1]);}) && (shen_is_type_js(V1269[1][2][1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][1][2][2][2])) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && (shen_empty$question$_js(V1269[2][2]))))))))))))))) ? (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][2][1], V1269[1][2][2]]], V1269[2]])(V1269[1][2][1][2][2][1])) : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$_"], V1269[1][2][1]);})))))))))) ? (shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1])(V1270)) : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ephemeral$_variable$question$), V1269[1][2][1]), V1269[2][1])))))))))) ? (shen_tail_call(shen_tail_call(shen_subst, V1269[2][1]), V1269[1][2][1])(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), V1270))) : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(shen_variable$question$, V1269[1][2][1])))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V1269[1][2][1], [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, V1269[2][1], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), V1270), []]]]]]] : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1270);}) && shen_tail_call(shen_get_fn_js(shen_prolog$_constant$question$), V1269[1][2][1]))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V1269[1][2][1], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1270);}) && shen_tail_call(shen_get_fn_js(shen_prolog$_constant$question$), V1269[1][2][1]))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V1269[1][2][1], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_variable"], []]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, V1269[1][2][1], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "$plus$"]), []]]]]]], [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1270);}))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_non_empty"], [shen_type_cons, [shen_type_symbol, "list"], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][2], V1269[1][2][2]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]]), [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : (((shen_is_type_js(V1269, shen_type_cons) && (shen_is_type_js(V1269[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_mu"], V1269[1][1]);}) && (shen_is_type_js(V1269[1][2], shen_type_cons) && (shen_is_type_js(V1269[1][2][1], shen_type_cons) && (shen_is_type_js(V1269[1][2][2], shen_type_cons) && ((shen_empty$question$_js(V1269[1][2][2][2])) && (shen_is_type_js(V1269[2], shen_type_cons) && ((shen_empty$question$_js(V1269[2][2])) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1270);}))))))))))) ? ((function(Z) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_be"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_result"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, [shen_type_symbol, "shen_dereferencing"], V1269[2]]]]], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_non_empty"], [shen_type_cons, [shen_type_symbol, "list"], []]]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_mu"], [shen_type_cons, V1269[1][2][1][2], V1269[1][2][2]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, [shen_type_symbol, "shen_of"], [shen_type_cons, Z, []]]]], []]]), [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "shen_a"], [shen_type_cons, [shen_type_symbol, "shen_variable"], []]]]], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_extract$_vars), V1269[1][2][1]), [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "shen_then"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, Z, [shen_type_cons, [shen_type_symbol, "shen_to"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1269[1][2][1])), [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mu$_reduction), V1269[1][2][2][1]), [shen_type_symbol, "$plus$"]), []]]]]]], []]]]]]]]], [shen_type_cons, [shen_type_symbol, "shen_else"], [shen_type_cons, shen_fail_obj, []]]]]]], []]]]]]], []]]]]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
 : V1269))))))));});});
}
shen_mu$_reduction;

function shen_rcons$_form(V1271) {
  if (V1271 == undefined) return shen_rcons$_form;
  return ((shen_is_type_js(V1271, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V1271[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V1271[2]), []]]] : V1271);
}
shen_rcons$_form;

function shen_remove$_modes(V1272) {
  if (V1272 == undefined) return shen_remove$_modes;
  return (((shen_is_type_js(V1272, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1272[1]);}) && (shen_is_type_js(V1272[2], shen_type_cons) && (shen_is_type_js(V1272[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1272[2][2][1]);}) && (shen_empty$question$_js(V1272[2][2][2])))))))) ? (shen_get_fn_js(shen_remove$_modes)(V1272[2][1])) : (((shen_is_type_js(V1272, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "mode"], V1272[1]);}) && (shen_is_type_js(V1272[2], shen_type_cons) && (shen_is_type_js(V1272[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1272[2][2][1]);}) && (shen_empty$question$_js(V1272[2][2][2])))))))) ? (shen_get_fn_js(shen_remove$_modes)(V1272[2][1])) : ((shen_is_type_js(V1272, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1272[1]), shen_tail_call(shen_get_fn_js(shen_remove$_modes), V1272[2])] : V1272)));
}
shen_remove$_modes;

function shen_ephemeral$_variable$question$(V1273) {
  if (V1273 == undefined) return shen_ephemeral$_variable$question$;
  return (function lambda1485(V1274) {return (V1274 == undefined) ? lambda1485 : new Shen_tco_obj(function() {return (shen_tail_call(shen_variable$question$, V1273) && shen_tail_call(shen_variable$question$, V1274));});});
}
shen_ephemeral$_variable$question$;

function shen_prolog$_constant$question$(V1283) {
  if (V1283 == undefined) return shen_prolog$_constant$question$;
  return ((shen_is_type_js(V1283, shen_type_cons)) ? false : true);
}
shen_prolog$_constant$question$;

function shen_aum$_to$_shen(V1284) {
  if (V1284 == undefined) return shen_aum$_to$_shen;
  return (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_be"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V1284[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][2][1]), []]]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_result"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_dereferencing"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_lazyderef"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][1]), [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_if"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_else"], V1284[2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][2][1]), []]]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_a"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variable"], V1284[2][2][2][1]);}) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_pvar$question$"], [shen_type_cons, V1284[1], []]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_a"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_non_empty"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V1284[2][2][2][2][1]);}) && (shen_empty$question$_js(V1284[2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, V1284[1], []]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_rename"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variables"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && ((shen_empty$question$_js(V1284[2][2][2][2][1])) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1284[2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V1284[2][2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2][2][2])))))))))))))))))) ? (shen_get_fn_js(shen_aum$_to$_shen)(V1284[2][2][2][2][2][2][2][1])) : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_rename"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_variables"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2][1], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "and"], V1284[2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_then"], V1284[2][2][2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2][2][2])))))))))))))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V1284[2][2][2][2][1][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_newpv"], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), [shen_type_cons, [shen_type_symbol, "shen_rename"], [shen_type_cons, [shen_type_symbol, "shen_the"], [shen_type_cons, [shen_type_symbol, "shen_variables"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, V1284[2][2][2][2][1][2], V1284[2][2][2][2][2]]]]]]), []]]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "bind"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_to"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_in"], V1284[2][2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2][2])))))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_bindv"], [shen_type_cons, V1284[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_chwild), V1284[2][2][2][1]), [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), V1284[2][2][2][2][2][1]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_unbindv"], [shen_type_cons, V1284[2][1], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]]], [shen_type_cons, [shen_type_symbol, "Result"], []]]], []]]]], []]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "is"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "identical"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_to"], V1284[2][2][2][1]);}) && (shen_is_type_js(V1284[2][2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2][2]))))))))))) ? [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, V1284[2][2][2][2][1], [shen_type_cons, V1284[1], []]]] : ((shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, V1284);})) ? false : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "head"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "hd"], V1284[2][2][2]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "tail"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_of"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "tl"], V1284[2][2][2]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_pop"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_stack"], V1284[2][2][1]);}) && (shen_empty$question$_js(V1284[2][2][2]))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_incinfs"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]], []]]] : (((shen_is_type_js(V1284, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "call"], V1284[1]);}) && (shen_is_type_js(V1284[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_the"], V1284[2][1]);}) && (shen_is_type_js(V1284[2][2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_continuation"], V1284[2][2][1]);}) && (shen_is_type_js(V1284[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1284[2][2][2][2])))))))))) ? [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_incinfs"], []], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call$_the$_continuation), shen_tail_call(shen_get_fn_js(shen_chwild), V1284[2][2][2][1])), [shen_type_symbol, "ProcessN"]), [shen_type_symbol, "Continuation"]), []]]] : V1284))))))))))))));
}
shen_aum$_to$_shen;

function shen_chwild(V1285) {
  if (V1285 == undefined) return shen_chwild;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V1285, [shen_type_symbol, "$_"]);})) ? [shen_type_cons, [shen_type_symbol, "shen_newpv"], [shen_type_cons, [shen_type_symbol, "ProcessN"], []]] : ((shen_is_type_js(V1285, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1486(V1286) {return (V1286 == undefined) ? lambda1486 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_chwild)(V1286));});}))(V1285)) : V1285));
}
shen_chwild;

function shen_newpv(V1287) {
  if (V1287 == undefined) return shen_newpv;
  return ((function(Count$plus$1) {return new Shen_tco_obj(function() {return ((function(IncVar) {return new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(ResizeVectorIfNeeded) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_mk_pvar)(Count$plus$1));});})(((shen_tail_call(function() {return shen_equal$question$_js(Count$plus$1, shen_tail_call(shen_limit, Vector));})) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_resizeprocessvector), V1287), Count$plus$1) : [shen_type_symbol, "shen_skip"])))
;});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1287)))
;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V1287, Count$plus$1)))
;});})((shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V1287) + 1)))
;
}
shen_newpv;

function shen_resizeprocessvector(V1288) {
  if (V1288 == undefined) return shen_resizeprocessvector;
  return (function lambda1487(V1289) {return (V1289 == undefined) ? lambda1487 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(BigVector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1288, BigVector);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_resize_vector), Vector), (V1289 + V1289)), [shen_type_symbol, "shen__null_"])))
;});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1288)))
;});});
}
shen_resizeprocessvector;

function shen_resize_vector(V1290) {
  if (V1290 == undefined) return shen_resize_vector;
  return (function lambda1489(V1291) {return (V1291 == undefined) ? lambda1489 : new Shen_tco_obj(function() {return (function lambda1488(V1292) {return (V1292 == undefined) ? lambda1488 : new Shen_tco_obj(function() {return ((function(BigVector) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector), V1290), BigVector), shen_tail_call(shen_limit, V1290)), V1291)(V1292));});})(shen_absvector_set_js(shen_tail_call(shen_absvector, (1 + V1291)), 0, V1291)))
;});});});});
}
shen_resize_vector;

function shen_copy_vector(V1293) {
  if (V1293 == undefined) return shen_copy_vector;
  return (function lambda1493(V1294) {return (V1294 == undefined) ? lambda1493 : new Shen_tco_obj(function() {return (function lambda1492(V1295) {return (V1295 == undefined) ? lambda1492 : new Shen_tco_obj(function() {return (function lambda1491(V1296) {return (V1296 == undefined) ? lambda1491 : new Shen_tco_obj(function() {return (function lambda1490(V1297) {return (V1297 == undefined) ? lambda1490 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_2), (1 + V1295)), (V1296 + 1)), V1297)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_1), 1), V1293), V1294), (1 + V1295))));});});});});});});});});
}
shen_copy_vector;

function shen_copy_vector_stage_1(V1300) {
  if (V1300 == undefined) return shen_copy_vector_stage_1;
  return (function lambda1496(V1301) {return (V1301 == undefined) ? lambda1496 : new Shen_tco_obj(function() {return (function lambda1495(V1302) {return (V1302 == undefined) ? lambda1495 : new Shen_tco_obj(function() {return (function lambda1494(V1303) {return (V1303 == undefined) ? lambda1494 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1303, V1300);})) ? V1302 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_1), (1 + V1300)), V1301), shen_absvector_set_js(V1302, V1300, shen_absvector_ref_js(V1301, V1300)))(V1303)));});});});});});});
}
shen_copy_vector_stage_1;

function shen_copy_vector_stage_2(V1307) {
  if (V1307 == undefined) return shen_copy_vector_stage_2;
  return (function lambda1499(V1308) {return (V1308 == undefined) ? lambda1499 : new Shen_tco_obj(function() {return (function lambda1498(V1309) {return (V1309 == undefined) ? lambda1498 : new Shen_tco_obj(function() {return (function lambda1497(V1310) {return (V1310 == undefined) ? lambda1497 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1308, V1307);})) ? V1310 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copy_vector_stage_2), (V1307 + 1)), V1308), V1309)(shen_absvector_set_js(V1310, V1307, V1309))));});});});});});});
}
shen_copy_vector_stage_2;

function shen_mk_pvar(V1312) {
  if (V1312 == undefined) return shen_mk_pvar;
  return shen_absvector_set_js(shen_absvector_set_js(shen_tail_call(shen_absvector, 2), 0, [shen_type_symbol, "shen_pvar"]), 1, V1312);
}
shen_mk_pvar;

function shen_pvar$question$(V1313) {
  if (V1313 == undefined) return shen_pvar$question$;
  return (shen_absvector$question$_js(V1313) && shen_tail_call(function() {return shen_equal$question$_js(shen_absvector_ref_js(V1313, 0), [shen_type_symbol, "shen_pvar"]);}));
}
shen_pvar$question$;

function shen_bindv(V1314) {
  if (V1314 == undefined) return shen_bindv;
  return (function lambda1501(V1315) {return (V1315 == undefined) ? lambda1501 : new Shen_tco_obj(function() {return (function lambda1500(V1316) {return (V1316 == undefined) ? lambda1500 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(Vector, shen_absvector_ref_js(V1314, 1), V1315);});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1316)))
;});});});});
}
shen_bindv;

function shen_unbindv(V1317) {
  if (V1317 == undefined) return shen_unbindv;
  return (function lambda1502(V1318) {return (V1318 == undefined) ? lambda1502 : new Shen_tco_obj(function() {return ((function(Vector) {return new Shen_tco_obj(function() {return shen_absvector_set_js(Vector, shen_absvector_ref_js(V1317, 1), [shen_type_symbol, "shen__null_"]);});})(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1318)))
;});});
}
shen_unbindv;

function shen_incinfs() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$infs$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"])));}
shen_incinfs;

function shen_call$_the$_continuation(V1319) {
  if (V1319 == undefined) return shen_call$_the$_continuation;
  return (function lambda1504(V1320) {return (V1320 == undefined) ? lambda1504 : new Shen_tco_obj(function() {return (function lambda1503(V1321) {return (V1321 == undefined) ? lambda1503 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1319, shen_type_cons) && (shen_is_type_js(V1319[1], shen_type_cons) && (shen_empty$question$_js(V1319[2]))))) ? [shen_type_cons, V1319[1][1], shen_tail_call(shen_tail_call(shen_append, V1319[1][2]), [shen_type_cons, V1320, [shen_type_cons, V1321, []]])] : (((shen_is_type_js(V1319, shen_type_cons) && shen_is_type_js(V1319[1], shen_type_cons))) ? ((function(NewContinuation) {return new Shen_tco_obj(function() {return [shen_type_cons, V1319[1][1], shen_tail_call(shen_tail_call(shen_append, V1319[1][2]), [shen_type_cons, V1320, [shen_type_cons, NewContinuation, []]])];});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_newcontinuation), V1319[2]), V1320), V1321)))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call$_the$_continuation"]))));});});});});
}
shen_call$_the$_continuation;

function shen_newcontinuation(V1322) {
  if (V1322 == undefined) return shen_newcontinuation;
  return (function lambda1506(V1323) {return (V1323 == undefined) ? lambda1506 : new Shen_tco_obj(function() {return (function lambda1505(V1324) {return (V1324 == undefined) ? lambda1505 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1322))) ? V1324 : (((shen_is_type_js(V1322, shen_type_cons) && shen_is_type_js(V1322[1], shen_type_cons))) ? [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, [shen_type_cons, V1322[1][1], shen_tail_call(shen_tail_call(shen_append, V1322[1][2]), [shen_type_cons, V1323, [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_newcontinuation), V1322[2]), V1323), V1324), []]])], []]] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_newcontinuation"]))));});});});});
}
shen_newcontinuation;

function shen_return(V1329) {
  if (V1329 == undefined) return shen_return;
  return (function lambda1508(V1330) {return (V1330 == undefined) ? lambda1508 : new Shen_tco_obj(function() {return (function lambda1507(V1331) {return (V1331 == undefined) ? lambda1507 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_deref), V1329)(V1330));});});});});
}
shen_return;

function shen_measure$amp$return(V1336) {
  if (V1336 == undefined) return shen_measure$amp$return;
  return (function lambda1510(V1337) {return (V1337 == undefined) ? lambda1510 : new Shen_tco_obj(function() {return (function lambda1509(V1338) {return (V1338 == undefined) ? lambda1509 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~A inferences~%"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"]), []]),
  (shen_tail_call(shen_get_fn_js(shen_deref), V1336)(V1337)));});});});});
}
shen_measure$amp$return;

function shen_unify(V1339) {
  if (V1339 == undefined) return shen_unify;
  return (function lambda1513(V1340) {return (V1340 == undefined) ? lambda1513 : new Shen_tco_obj(function() {return (function lambda1512(V1341) {return (V1341 == undefined) ? lambda1512 : new Shen_tco_obj(function() {return (function lambda1511(V1342) {return (V1342 == undefined) ? lambda1511 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1339), V1341)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1340), V1341)), V1341)(V1342));});});});});});});
}
shen_unify;

function shen_lzy$eq$(V1359) {
  if (V1359 == undefined) return shen_lzy$eq$;
  return (function lambda1516(V1360) {return (V1360 == undefined) ? lambda1516 : new Shen_tco_obj(function() {return (function lambda1515(V1361) {return (V1361 == undefined) ? lambda1515 : new Shen_tco_obj(function() {return (function lambda1514(V1362) {return (V1362 == undefined) ? lambda1514 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1360, V1359);})) ? (V1362()) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1359)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1359), V1360), V1361)(V1362)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1360)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1360), V1359), V1361)(V1362)) : (((shen_is_type_js(V1359, shen_type_cons) && shen_is_type_js(V1360, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1359[1]), V1361)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1360[1]), V1361)), V1361)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1359[2]), V1361)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1360[2]), V1361)), V1361)(V1362));});}))) : false))));});});});});});});
}
shen_lzy$eq$;

function shen_deref(V1364) {
  if (V1364 == undefined) return shen_deref;
  return (function lambda1517(V1365) {return (V1365 == undefined) ? lambda1517 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1364, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1364[1]), V1365), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1364[2]), V1365)] : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1364)) ? ((function(Value) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Value, [shen_type_symbol, "shen__null_"]);})) ? V1364 : (shen_tail_call(shen_get_fn_js(shen_deref), Value)(V1365)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_valvector), V1364), V1365)))
 : V1364));});});
}
shen_deref;

function shen_lazyderef(V1366) {
  if (V1366 == undefined) return shen_lazyderef;
  return (function lambda1518(V1367) {return (V1367 == undefined) ? lambda1518 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1366)) ? ((function(Value) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Value, [shen_type_symbol, "shen__null_"]);})) ? V1366 : (shen_tail_call(shen_get_fn_js(shen_lazyderef), Value)(V1367)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_valvector), V1366), V1367)))
 : V1366);});});
}
shen_lazyderef;

function shen_valvector(V1368) {
  if (V1368 == undefined) return shen_valvector;
  return (function lambda1519(V1369) {return (V1369 == undefined) ? lambda1519 : new Shen_tco_obj(function() {return shen_absvector_ref_js(shen_absvector_ref_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1369), shen_absvector_ref_js(V1368, 1));});});
}
shen_valvector;

function shen_unify$excl$(V1370) {
  if (V1370 == undefined) return shen_unify$excl$;
  return (function lambda1522(V1371) {return (V1371 == undefined) ? lambda1522 : new Shen_tco_obj(function() {return (function lambda1521(V1372) {return (V1372 == undefined) ? lambda1521 : new Shen_tco_obj(function() {return (function lambda1520(V1373) {return (V1373 == undefined) ? lambda1520 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1370), V1372)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1371), V1372)), V1372)(V1373));});});});});});});
}
shen_unify$excl$;

function shen_lzy$eq$$excl$(V1390) {
  if (V1390 == undefined) return shen_lzy$eq$$excl$;
  return (function lambda1525(V1391) {return (V1391 == undefined) ? lambda1525 : new Shen_tco_obj(function() {return (function lambda1524(V1392) {return (V1392 == undefined) ? lambda1524 : new Shen_tco_obj(function() {return (function lambda1523(V1393) {return (V1393 == undefined) ? lambda1523 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1391, V1390);})) ? (V1393()) : (((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1390) && (!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1390), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1391), V1392))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1390), V1391), V1392)(V1393)) : (((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1391) && (!shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1391), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V1390), V1392))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V1391), V1390), V1392)(V1393)) : (((shen_is_type_js(V1390, shen_type_cons) && shen_is_type_js(V1391, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1390[1]), V1392)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1391[1]), V1392)), V1392)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$excl$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1390[2]), V1392)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1391[2]), V1392)), V1392)(V1393));});}))) : false))));});});});});});});
}
shen_lzy$eq$$excl$;

function shen_occurs$question$(V1403) {
  if (V1403 == undefined) return shen_occurs$question$;
  return (function lambda1526(V1404) {return (V1404 == undefined) ? lambda1526 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1404, V1403);})) ? true : ((shen_is_type_js(V1404, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1403), V1404[1]) || shen_tail_call(shen_tail_call(shen_get_fn_js(shen_occurs$question$), V1403), V1404[2])) : false));});});
}
shen_occurs$question$;

function shen_identical(V1406) {
  if (V1406 == undefined) return shen_identical;
  return (function lambda1529(V1407) {return (V1407 == undefined) ? lambda1529 : new Shen_tco_obj(function() {return (function lambda1528(V1408) {return (V1408 == undefined) ? lambda1528 : new Shen_tco_obj(function() {return (function lambda1527(V1409) {return (V1409 == undefined) ? lambda1527 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1406), V1408)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1407), V1408)), V1408)(V1409));});});});});});});
}
shen_identical;

function shen_lzy$eq$$eq$(V1426) {
  if (V1426 == undefined) return shen_lzy$eq$$eq$;
  return (function lambda1532(V1427) {return (V1427 == undefined) ? lambda1532 : new Shen_tco_obj(function() {return (function lambda1531(V1428) {return (V1428 == undefined) ? lambda1531 : new Shen_tco_obj(function() {return (function lambda1530(V1429) {return (V1429 == undefined) ? lambda1530 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1427, V1426);})) ? (V1429()) : (((shen_is_type_js(V1426, shen_type_cons) && shen_is_type_js(V1427, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1426[1]), V1428)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1427[1]), V1428)), V1428)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lzy$eq$$eq$), V1426[2]), V1427[2]), V1428)(V1429));});}))) : false));});});});});});});
}
shen_lzy$eq$$eq$;

function shen_pvar(V1431) {
  if (V1431 == undefined) return shen_pvar;
  return (shen_tail_call(shen_intmake_string, "Var~A")([shen_tuple, shen_absvector_ref_js(V1431, 1), []]));
}
shen_pvar;

function shen_bind(V1432) {
  if (V1432 == undefined) return shen_bind;
  return (function lambda1535(V1433) {return (V1433 == undefined) ? lambda1535 : new Shen_tco_obj(function() {return (function lambda1534(V1434) {return (V1434 == undefined) ? lambda1534 : new Shen_tco_obj(function() {return (function lambda1533(V1435) {return (V1435 == undefined) ? lambda1533 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V1432), V1433), V1434),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V1432), V1434),
  Result);});})(shen_tail_call(V1435)))
);});});});});});});
}
shen_bind;

function shen_fwhen(V1450) {
  if (V1450 == undefined) return shen_fwhen;
  return (function lambda1537(V1451) {return (V1451 == undefined) ? lambda1537 : new Shen_tco_obj(function() {return (function lambda1536(V1452) {return (V1452 == undefined) ? lambda1536 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V1450);})) ? (V1452()) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V1450);})) ? false : (shen_tail_call(shen_interror, "fwhen expects a boolean: not ~S%")([shen_tuple, V1450, []]))));});});});});
}
shen_fwhen;

function shen_call(V1465) {
  if (V1465 == undefined) return shen_call;
  return (function lambda1539(V1466) {return (V1466 == undefined) ? lambda1539 : new Shen_tco_obj(function() {return (function lambda1538(V1467) {return (V1467 == undefined) ? lambda1538 : new Shen_tco_obj(function() {return ((shen_is_type_js(V1465, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call_help), shen_tail_call(shen_get_fn_js(shen_m$_prolog$_to$_s_prolog$_predicate), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V1465[1]), V1466))), V1465[2]), V1466)(V1467)) : false);});});});});
}
shen_call;

function shen_call_help(V1468) {
  if (V1468 == undefined) return shen_call_help;
  return (function lambda1542(V1469) {return (V1469 == undefined) ? lambda1542 : new Shen_tco_obj(function() {return (function lambda1541(V1470) {return (V1470 == undefined) ? lambda1541 : new Shen_tco_obj(function() {return (function lambda1540(V1471) {return (V1471 == undefined) ? lambda1540 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1469))) ? (shen_tail_call(shen_get_fn_js(V1468), V1470)(V1471)) : ((shen_is_type_js(V1469, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_call_help), shen_tail_call(shen_get_fn_js(V1468), V1469[1])), V1469[2]), V1470)(V1471)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call_help"]))));});});});});});});
}
shen_call_help;

function shen_intprolog(V1472) {
  if (V1472 == undefined) return shen_intprolog;
  return (((shen_is_type_js(V1472, shen_type_cons) && shen_is_type_js(V1472[1], shen_type_cons))) ? ((function(ProcessN) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help), V1472[1][1]), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables), [shen_type_cons, V1472[1][2], [shen_type_cons, V1472[2], []]]), ProcessN))(ProcessN));});})(shen_tail_call(shen_get_fn_js(shen_start_new_prolog_process))))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog"])));
}
shen_intprolog;

function shen_intprolog_help(V1473) {
  if (V1473 == undefined) return shen_intprolog_help;
  return (function lambda1544(V1474) {return (V1474 == undefined) ? lambda1544 : new Shen_tco_obj(function() {return (function lambda1543(V1475) {return (V1475 == undefined) ? lambda1543 : new Shen_tco_obj(function() {return (((shen_is_type_js(V1474, shen_type_cons) && (shen_is_type_js(V1474[2], shen_type_cons) && (shen_empty$question$_js(V1474[2][2]))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help_help), V1473), V1474[1]), V1474[2][1])(V1475)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog_help"])));});});});});
}
shen_intprolog_help;

function shen_intprolog_help_help(V1476) {
  if (V1476 == undefined) return shen_intprolog_help_help;
  return (function lambda1547(V1477) {return (V1477 == undefined) ? lambda1547 : new Shen_tco_obj(function() {return (function lambda1546(V1478) {return (V1478 == undefined) ? lambda1546 : new Shen_tco_obj(function() {return (function lambda1545(V1479) {return (V1479 == undefined) ? lambda1545 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1477))) ? (shen_tail_call(shen_get_fn_js(V1476), V1479)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_call_rest), V1478)(V1479));});}))) : ((shen_is_type_js(V1477, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_intprolog_help_help), shen_tail_call(shen_get_fn_js(V1476), V1477[1])), V1477[2]), V1478)(V1479)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_intprolog_help_help"]))));});});});});});});
}
shen_intprolog_help_help;

function shen_call_rest(V1482) {
  if (V1482 == undefined) return shen_call_rest;
  return (function lambda1548(V1483) {return (V1483 == undefined) ? lambda1548 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1482))) ? true : (((shen_is_type_js(V1482, shen_type_cons) && (shen_is_type_js(V1482[1], shen_type_cons) && shen_is_type_js(V1482[1][2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_call_rest), [shen_type_cons, [shen_type_cons, shen_tail_call(V1482[1][1], V1482[1][2][1]), V1482[1][2][2]], V1482[2]])(V1483)) : (((shen_is_type_js(V1482, shen_type_cons) && (shen_is_type_js(V1482[1], shen_type_cons) && (shen_empty$question$_js(V1482[1][2]))))) ? (shen_tail_call(V1482[1][1], V1483)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_call_rest), V1482[2])(V1483));});}))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_call_rest"])))));});});
}
shen_call_rest;

function shen_start_new_prolog_process() {return ((function(IncrementProcessCounter) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_initialise_prolog)(IncrementProcessCounter));});})((shen_globals[[shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"])))))
;}
shen_start_new_prolog_process;

function shen_insert_prolog_variables(V1484) {
  if (V1484 == undefined) return shen_insert_prolog_variables;
  return (function lambda1549(V1485) {return (V1485 == undefined) ? lambda1549 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), V1484), shen_tail_call(shen_get_fn_js(shen_flatten), V1484))(V1485));});});
}
shen_insert_prolog_variables;

function shen_insert_prolog_variables_help(V1490) {
  if (V1490 == undefined) return shen_insert_prolog_variables_help;
  return (function lambda1551(V1491) {return (V1491 == undefined) ? lambda1551 : new Shen_tco_obj(function() {return (function lambda1550(V1492) {return (V1492 == undefined) ? lambda1550 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1491))) ? V1490 : (((shen_is_type_js(V1491, shen_type_cons) && shen_tail_call(shen_variable$question$, V1491[1]))) ? ((function(V) {return new Shen_tco_obj(function() {return ((function(XV$slash$Y) {return new Shen_tco_obj(function() {return ((function(Z_Y) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), XV$slash$Y), Z_Y)(V1492));});})(shen_tail_call(shen_tail_call(shen_remove, V1491[1]), V1491[2])))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V), V1491[1]), V1490)))
;});})(shen_tail_call(shen_get_fn_js(shen_newpv), V1492)))
 : ((shen_is_type_js(V1491, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables_help), V1490), V1491[2])(V1492)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_insert_prolog_variables_help"])))));});});});});
}
shen_insert_prolog_variables_help;

function shen_initialise_prolog(V1493) {
  if (V1493 == undefined) return shen_initialise_prolog;
  return ((function(Vector) {return new Shen_tco_obj(function() {return ((function(Counter) {return new Shen_tco_obj(function() {return V1493;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"]), V1493, 1)))
;});})(shen_absvector_set_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"]), V1493, shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fillvector), shen_tail_call(shen_vector, 10)), 1), 11), [shen_type_symbol, "shen__null_"]))))
;
}
shen_initialise_prolog;



//## FILE js/track.js

;

function shen_f$_error(V1079) {
  if (V1079 == undefined) return shen_f$_error;
  return (shen_tail_call(shen_tail_call(shen_intoutput, "partial function ~A;~%"), [shen_tuple, V1079, []]),
  (((((!shen_tail_call(shen_get_fn_js(shen_tracked$question$), V1079)) && shen_tail_call(shen_y_or_n$question$, shen_tail_call(shen_tail_call(shen_intmake_string, "track ~A? "), [shen_tuple, V1079, []])))) ? shen_tail_call(shen_get_fn_js(shen_track_function), shen_tail_call(shen_ps, V1079)) : [shen_type_symbol, "shen_ok"]),
  (shen_simple_error("aborted"))));
}
shen_f$_error;

function shen_tracked$question$(V1080) {
  if (V1080 == undefined) return shen_tracked$question$;
  return (shen_tail_call(shen_element$question$, V1080)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tracking$asterisk$"])));
}
shen_tracked$question$;

function shen_track(V1081) {
  if (V1081 == undefined) return shen_track;
  return ((function(Source) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_track_function)(Source));});})(shen_tail_call(shen_ps, V1081)))
;
}
shen_track;

function shen_track_function(V1082) {
  if (V1082 == undefined) return shen_track_function;
  return (((shen_is_type_js(V1082, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1082[1]);}) && (shen_is_type_js(V1082[2], shen_type_cons) && (shen_is_type_js(V1082[2][2], shen_type_cons) && (shen_is_type_js(V1082[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1082[2][2][2][2])))))))) ? ((function(KL) {return new Shen_tco_obj(function() {return ((function(Ob) {return new Shen_tco_obj(function() {return ((function(Tr) {return new Shen_tco_obj(function() {return Ob;});})((shen_globals[[shen_type_symbol, "shen_$asterisk$tracking$asterisk$"][1]] = [shen_type_cons, Ob, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tracking$asterisk$"])])))
;});})(shen_tail_call(shen_eval, KL)))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V1082[2][1], [shen_type_cons, V1082[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_tracking_code), V1082[2][1]), V1082[2][2][1]), V1082[2][2][2][1]), []]]]]))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_track_function"])));
}
shen_track_function;

function shen_insert_tracking_code(V1083) {
  if (V1083 == undefined) return shen_insert_tracking_code;
  return (function lambda1676(V1084) {return (V1084 == undefined) ? lambda1676 : new Shen_tco_obj(function() {return (function lambda1675(V1085) {return (V1085 == undefined) ? lambda1675 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, 1, []]]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_input_track"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, V1083, [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cons$_form), V1084), []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_terpri_or_read_char"], []], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V1085, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_output_track"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, V1083, [shen_type_cons, [shen_type_symbol, "Result"], []]]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], []]], [shen_type_cons, 1, []]]], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_terpri_or_read_char"], []], [shen_type_cons, [shen_type_symbol, "Result"], []]]], []]]], []]]], []]]]], []]]], []]]], []]]];});});});});
}
shen_insert_tracking_code;

(shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = false);

function shen_step(V1090) {
  if (V1090 == undefined) return shen_step;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1090);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1090);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$step$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "step expects a + or a -.~%")([]))));
}
shen_step;

function shen_spy(V1095) {
  if (V1095 == undefined) return shen_spy;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V1095);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$spy$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V1095);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$spy$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "spy expects a + or a -.~%")([]))));
}
shen_spy;

function shen_terpri_or_read_char() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$step$asterisk$"])) ? (shen_get_fn_js(shen_check_byte)(shen_tail_call(shen_read_byte, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$stinput$asterisk$"])))) : (shen_nl(1)));}
shen_terpri_or_read_char;

function shen_check_byte(V1100) {
  if (V1100 == undefined) return shen_check_byte;
  return ((shen_tail_call(function() {return shen_equal$question$_js(V1100, shen_tail_call(shen_get_fn_js(shen_hat)));})) ? (shen_tail_call(shen_interror, "aborted")([])) : true);
}
shen_check_byte;

function shen_input_track(V1101) {
  if (V1101 == undefined) return shen_input_track;
  return (function lambda1678(V1102) {return (V1102 == undefined) ? lambda1678 : new Shen_tco_obj(function() {return (function lambda1677(V1103) {return (V1103 == undefined) ? lambda1677 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~%~A<~A> Inputs to ~A ~%~A"), [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1101), [shen_tuple, V1101, [shen_tuple, V1102, [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1101), [shen_tuple, V1103, []]]]]]),
  (shen_get_fn_js(shen_recursively_print)(V1103)));});});});});
}
shen_input_track;

function shen_recursively_print(V1104) {
  if (V1104 == undefined) return shen_recursively_print;
  return (((shen_empty$question$_js(V1104))) ? (shen_tail_call(shen_intoutput, " ==>")([])) : ((shen_is_type_js(V1104, shen_type_cons)) ? (shen_tail_call(shen_print, V1104[1]),
  (shen_tail_call(shen_tail_call(shen_intoutput, ", "), []),
  (shen_get_fn_js(shen_recursively_print)(V1104[2])))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_recursively_print"]))));
}
shen_recursively_print;

function shen_spaces(V1105) {
  if (V1105 == undefined) return shen_spaces;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V1105);})) ? "" : (" " + shen_tail_call(shen_get_fn_js(shen_spaces), (V1105 - 1))));
}
shen_spaces;

function shen_output_track(V1106) {
  if (V1106 == undefined) return shen_output_track;
  return (function lambda1680(V1107) {return (V1107 == undefined) ? lambda1680 : new Shen_tco_obj(function() {return (function lambda1679(V1108) {return (V1108 == undefined) ? lambda1679 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~%~A<~A> Output from ~A ~%~A==> ~S")([shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1106), [shen_tuple, V1106, [shen_tuple, V1107, [shen_tuple, shen_tail_call(shen_get_fn_js(shen_spaces), V1106), [shen_tuple, V1108, []]]]]]));});});});});
}
shen_output_track;

function shen_untrack(V1109) {
  if (V1109 == undefined) return shen_untrack;
  return (shen_eval(shen_tail_call(shen_ps, V1109)));
}
shen_untrack;

function shen_profile(V1110) {
  if (V1110 == undefined) return shen_profile;
  return (shen_get_fn_js(shen_profile_help)(shen_tail_call(shen_ps, V1110)));
}
shen_profile;

function shen_profile_help(V1115) {
  if (V1115 == undefined) return shen_profile_help;
  return (((shen_is_type_js(V1115, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defun"], V1115[1]);}) && (shen_is_type_js(V1115[2], shen_type_cons) && (shen_is_type_js(V1115[2][2], shen_type_cons) && (shen_is_type_js(V1115[2][2][2], shen_type_cons) && (shen_empty$question$_js(V1115[2][2][2][2])))))))) ? ((function(G) {return new Shen_tco_obj(function() {return ((function(Profile) {return new Shen_tco_obj(function() {return ((function(Def) {return new Shen_tco_obj(function() {return ((function(CompileProfile) {return new Shen_tco_obj(function() {return ((function(CompileG) {return new Shen_tco_obj(function() {return V1115[2][1];});})(shen_tail_call(shen_eval_without_macros, Def)))
;});})(shen_tail_call(shen_eval_without_macros, Profile)))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, G, [shen_type_cons, V1115[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, G), V1115[2][1]), V1115[2][2][2][1]), []]]]]))
;});})([shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, V1115[2][1], [shen_type_cons, V1115[2][2][1], [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_profile_func), V1115[2][1]), V1115[2][2][1]), [shen_type_cons, G, V1115[2][2][1]]), []]]]]))
;});})(shen_tail_call(shen_gensym, [shen_type_symbol, "shen_f"])))
 : (shen_tail_call(shen_interror, "Cannot profile.~%")([])));
}
shen_profile_help;

function shen_unprofile(V1116) {
  if (V1116 == undefined) return shen_unprofile;
  return (shen_untrack(V1116));
}
shen_unprofile;

function shen_profile_func(V1117) {
  if (V1117 == undefined) return shen_profile_func;
  return (function lambda1682(V1118) {return (V1118 == undefined) ? lambda1682 : new Shen_tco_obj(function() {return (function lambda1681(V1119) {return (V1119 == undefined) ? lambda1681 : new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Start"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V1119, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Start"], []]]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Record"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_put_profile"], [shen_type_cons, V1117, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_get_profile"], [shen_type_cons, V1117, []]], [shen_type_cons, [shen_type_symbol, "Finish"], []]]], []]]], [shen_type_cons, [shen_type_symbol, "Result"], []]]]], []]]]], []]]]], []]]]];});});});});
}
shen_profile_func;

function shen_profile_results(V1120) {
  if (V1120 == undefined) return shen_profile_results;
  return ((function(Results) {return new Shen_tco_obj(function() {return ((function(Initialise) {return new Shen_tco_obj(function() {return [shen_tuple, V1120, Results];});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_put_profile), V1120), 0)))
;});})(shen_tail_call(shen_get_fn_js(shen_get_profile), V1120)))
;
}
shen_profile_results;

function shen_get_profile(V1121) {
  if (V1121 == undefined) return shen_get_profile;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V1121), [shen_type_symbol, "profile"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return 0;});});
}
shen_get_profile;

function shen_put_profile(V1122) {
  if (V1122 == undefined) return shen_put_profile;
  return (function lambda1683(V1123) {return (V1123 == undefined) ? lambda1683 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V1122), [shen_type_symbol, "profile"]), V1123)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"])));});});
}
shen_put_profile;



//## FILE js/declarations.js

;

(shen_globals[[shen_type_symbol, "shen_$asterisk$installing_kl$asterisk$"][1]] = false);

(shen_globals[[shen_type_symbol, "shen_$asterisk$history$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "shen_$asterisk$tc$asterisk$"][1]] = false);

(shen_globals[[shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"][1]] = shen_tail_call(shen_vector, 20000));

(shen_globals[[shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"][1]] = 0);

(shen_globals[[shen_type_symbol, "shen_$asterisk$varcounter$asterisk$"][1]] = shen_tail_call(shen_vector, 1000));

(shen_globals[[shen_type_symbol, "shen_$asterisk$prologvectors$asterisk$"][1]] = shen_tail_call(shen_vector, 1000));

(shen_globals[[shen_type_symbol, "shen_$asterisk$reader_macros$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "$asterisk$printer$asterisk$"][1]] = [shen_type_cons, [shen_type_symbol, "shen_sys_print"], []]);

(shen_globals[[shen_type_symbol, "$asterisk$home_directory$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "shen_$asterisk$gensym$asterisk$"][1]] = 0);

(shen_globals[[shen_type_symbol, "shen_$asterisk$tracking$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "$asterisk$home_directory$asterisk$"][1]] = "");

(shen_globals[[shen_type_symbol, "shen_$asterisk$alphabet$asterisk$"][1]] = [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "B"], [shen_type_cons, [shen_type_symbol, "C"], [shen_type_cons, [shen_type_symbol, "D"], [shen_type_cons, [shen_type_symbol, "E"], [shen_type_cons, [shen_type_symbol, "F"], [shen_type_cons, [shen_type_symbol, "G"], [shen_type_cons, [shen_type_symbol, "H"], [shen_type_cons, [shen_type_symbol, "I"], [shen_type_cons, [shen_type_symbol, "J"], [shen_type_cons, [shen_type_symbol, "K"], [shen_type_cons, [shen_type_symbol, "L"], [shen_type_cons, [shen_type_symbol, "M"], [shen_type_cons, [shen_type_symbol, "N"], [shen_type_cons, [shen_type_symbol, "O"], [shen_type_cons, [shen_type_symbol, "P"], [shen_type_cons, [shen_type_symbol, "Q"], [shen_type_cons, [shen_type_symbol, "R"], [shen_type_cons, [shen_type_symbol, "S"], [shen_type_cons, [shen_type_symbol, "T"], [shen_type_cons, [shen_type_symbol, "U"], [shen_type_cons, [shen_type_symbol, "V"], [shen_type_cons, [shen_type_symbol, "W"], [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "Y"], [shen_type_cons, [shen_type_symbol, "Z"], []]]]]]]]]]]]]]]]]]]]]]]]]]]);

(shen_globals[[shen_type_symbol, "shen_$asterisk$special$asterisk$"][1]] = [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, [shen_type_symbol, "lambda"], [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "type"], [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_symbol, "input$plus$"], [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "open"], []]]]]]]]]]]]);

(shen_globals[[shen_type_symbol, "shen_$asterisk$extraspecial$asterisk$"][1]] = [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, [shen_type_symbol, "shen_process_datatype"], []]]);

(shen_globals[[shen_type_symbol, "shen_$asterisk$spy$asterisk$"][1]] = false);

(shen_globals[[shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "shen_$asterisk$alldatatypes$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "shen_$asterisk$synonyms$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "shen_$asterisk$system$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"][1]] = []);

(shen_globals[[shen_type_symbol, "shen_$asterisk$hush$asterisk$"][1]] = "Shen unhushed");

(shen_globals[[shen_type_symbol, "shen_$asterisk$maxcomplexity$asterisk$"][1]] = 128);

(shen_globals[[shen_type_symbol, "shen_$asterisk$occurs$asterisk$"][1]] = true);

(shen_globals[[shen_type_symbol, "shen_$asterisk$maxinferences$asterisk$"][1]] = 1000000);

(shen_globals[[shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"][1]] = 20);

(shen_globals[[shen_type_symbol, "shen_$asterisk$catch$asterisk$"][1]] = 0);

function shen_initialise$_arity$_table(V1494) {
  if (V1494 == undefined) return shen_initialise$_arity$_table;
  return (((shen_empty$question$_js(V1494))) ? [] : (((shen_is_type_js(V1494, shen_type_cons) && shen_is_type_js(V1494[2], shen_type_cons))) ? ((function(DecArity) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_initialise$_arity$_table)(V1494[2][2]));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_put, V1494[1]), [shen_type_symbol, "arity"]), V1494[2][1]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]))))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_initialise$_arity$_table"]))));
}
shen_initialise$_arity$_table;

function shen_arity(V1495) {
  if (V1495 == undefined) return shen_arity;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V1495), [shen_type_symbol, "arity"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return -1;});});
}
shen_arity;

shen_tail_call(shen_get_fn_js(shen_initialise$_arity$_table), [shen_type_cons, [shen_type_symbol, "adjoin"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "apply"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "arity"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "assoc"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "boolean$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "cd"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "concat"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "cn"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "declare"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "destroy"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "difference"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "dump"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "element$question$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "empty$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "interror"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "eval"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "explode"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "external"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "fail_if"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "fail"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "fix"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "findall"], [shen_type_cons, 5, [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "gensym"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "get"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "address_$gt$"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "$lt$_address"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$lt$_vector"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$gt$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$gt$$eq$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "hdv"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "hdstr"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "integer$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, 4, [shen_type_cons, [shen_type_symbol, "inferences"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "intoutput"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "make_string"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "intersection"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "length"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "lineread"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "load"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "$lt$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$lt$$eq$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "macroexpand"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "map"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "mapcan"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "intmake_string"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "maxinferences"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "nth"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "n_$gt$string"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "number$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "output"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "occurs_check"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "occurrences"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "occurs_check"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "package"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "print"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "profile"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "profile_results"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "ps"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "preclude"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "preclude_all_but"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "address_$gt$"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "put"], [shen_type_cons, 4, [shen_type_cons, [shen_type_symbol, "shen_reassemble"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "read_file_as_string"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "read_file"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "read_byte"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "remove"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "reverse"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "simple_error"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "specialise"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "spy"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "step"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "string_$gt$n"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "string$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "strong_warning"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "subst"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "symbol$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "tc"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "tc$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "track"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "trap_error"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "tuple$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "type"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "shen_return"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "unprofile"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "unify"], [shen_type_cons, 4, [shen_type_cons, [shen_type_symbol, "unify$excl$"], [shen_type_cons, 4, [shen_type_cons, [shen_type_symbol, "union"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "untrack"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "unspecialise"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "vector_$gt$"], [shen_type_cons, 3, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "variable$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "version"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "warn"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "write_to_file"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "y_or_n$question$"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$slash$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$eq$$eq$"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, 2, [shen_type_cons, [shen_type_symbol, "preclude"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "include"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "preclude_all_but"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "include_all_but"], [shen_type_cons, 1, [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, 2, []]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]);
;

function shen_systemf(V1496) {
  if (V1496 == undefined) return shen_systemf;
  return (shen_globals[[shen_type_symbol, "shen_$asterisk$system$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V1496), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$system$asterisk$"])));
}
shen_systemf;

function shen_adjoin(V1497) {
  if (V1497 == undefined) return shen_adjoin;
  return (function lambda1429(V1498) {return (V1498 == undefined) ? lambda1429 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_tail_call(shen_element$question$, V1497), V1498)) ? V1498 : [shen_type_cons, V1497, V1498]);});});
}
shen_adjoin;

shen_tail_call(shen_tail_call(shen_map, (function lambda1430(V1499) {return (V1499 == undefined) ? lambda1430 : new Shen_tco_obj(function() {return (shen_systemf(V1499));});})), [shen_type_cons, [shen_type_symbol, "$excl$"], [shen_type_cons, [shen_type_symbol, "$cbraceclose$"], [shen_type_cons, [shen_type_symbol, "$cbraceopen$"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$__"], [shen_type_cons, [shen_type_symbol, "$amp$$amp$"], [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "$sc$"], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_symbol, "$colon$$eq$"], [shen_type_cons, [shen_type_symbol, "$_"], [shen_type_cons, [shen_type_symbol, "_s_"], [shen_type_cons, [shen_type_symbol, "_o_"], [shen_type_cons, [shen_type_symbol, "_$asterisk$_"], [shen_type_cons, [shen_type_symbol, "$asterisk$language$asterisk$"], [shen_type_cons, [shen_type_symbol, "$asterisk$implementation$asterisk$"], [shen_type_cons, [shen_type_symbol, "$asterisk$stinput$asterisk$"], [shen_type_cons, [shen_type_symbol, "$asterisk$home_directory$asterisk$"], [shen_type_cons, [shen_type_symbol, "$asterisk$version$asterisk$"], [shen_type_cons, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"], [shen_type_cons, [shen_type_symbol, "$asterisk$printer$asterisk$"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, [shen_type_symbol, "$lt$_"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$e$gt$"], [shen_type_cons, [shen_type_symbol, "$eq$$eq$"], [shen_type_cons, [shen_type_symbol, "$eq$"], [shen_type_cons, [shen_type_symbol, "$gt$$eq$"], [shen_type_cons, [shen_type_symbol, "$gt$"], [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, [shen_type_symbol, "$eq$$excl$"], [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "$slash$"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "$lt$$eq$"], [shen_type_cons, [shen_type_symbol, "$lt$"], [shen_type_cons, [shen_type_symbol, "$gt$$gt$"], [shen_type_cons, shen_tail_call(shen_vector, 0), [shen_type_cons, [shen_type_symbol, "y_or_n$question$"], [shen_type_cons, [shen_type_symbol, "write_to_file"], [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_symbol, "when"], [shen_type_cons, [shen_type_symbol, "warn"], [shen_type_cons, [shen_type_symbol, "version"], [shen_type_cons, [shen_type_symbol, "verified"], [shen_type_cons, [shen_type_symbol, "variable$question$"], [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "vector_$gt$"], [shen_type_cons, [shen_type_symbol, "$lt$_vector"], [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "vector$question$"], [shen_type_cons, [shen_type_symbol, "unspecialise"], [shen_type_cons, [shen_type_symbol, "untrack"], [shen_type_cons, [shen_type_symbol, "union"], [shen_type_cons, [shen_type_symbol, "unify"], [shen_type_cons, [shen_type_symbol, "unify$excl$"], [shen_type_cons, [shen_type_symbol, "unprofile"], [shen_type_cons, [shen_type_symbol, "shen_return"], [shen_type_cons, [shen_type_symbol, "type"], [shen_type_cons, [shen_type_symbol, "tuple$question$"], [shen_type_cons, true, [shen_type_cons, [shen_type_symbol, "trap_error"], [shen_type_cons, [shen_type_symbol, "track"], [shen_type_cons, [shen_type_symbol, "time"], [shen_type_cons, [shen_type_symbol, "thaw"], [shen_type_cons, [shen_type_symbol, "tc$question$"], [shen_type_cons, [shen_type_symbol, "tc"], [shen_type_cons, [shen_type_symbol, "tl"], [shen_type_cons, [shen_type_symbol, "tlstr"], [shen_type_cons, [shen_type_symbol, "tlv"], [shen_type_cons, [shen_type_symbol, "tail"], [shen_type_cons, [shen_type_symbol, "systemf"], [shen_type_cons, [shen_type_symbol, "synonyms"], [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "symbol$question$"], [shen_type_cons, [shen_type_symbol, "sum"], [shen_type_cons, [shen_type_symbol, "subst"], [shen_type_cons, [shen_type_symbol, "string$question$"], [shen_type_cons, [shen_type_symbol, "string_$gt$n"], [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "stinput"], [shen_type_cons, [shen_type_symbol, "step"], [shen_type_cons, [shen_type_symbol, "spy"], [shen_type_cons, [shen_type_symbol, "specialise"], [shen_type_cons, [shen_type_symbol, "snd"], [shen_type_cons, [shen_type_symbol, "simple_error"], [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "save"], [shen_type_cons, [shen_type_symbol, "str"], [shen_type_cons, [shen_type_symbol, "reverse"], [shen_type_cons, [shen_type_symbol, "remove"], [shen_type_cons, [shen_type_symbol, "read"], [shen_type_cons, [shen_type_symbol, "read_file"], [shen_type_cons, [shen_type_symbol, "read_file_as_bytelist"], [shen_type_cons, [shen_type_symbol, "read_file_as_string"], [shen_type_cons, [shen_type_symbol, "read_byte"], [shen_type_cons, [shen_type_symbol, "quit"], [shen_type_cons, [shen_type_symbol, "put"], [shen_type_cons, [shen_type_symbol, "preclude"], [shen_type_cons, [shen_type_symbol, "preclude_all_but"], [shen_type_cons, [shen_type_symbol, "ps"], [shen_type_cons, [shen_type_symbol, "prolog$question$"], [shen_type_cons, [shen_type_symbol, "profile_results"], [shen_type_cons, [shen_type_symbol, "profile"], [shen_type_cons, [shen_type_symbol, "print"], [shen_type_cons, [shen_type_symbol, "pr"], [shen_type_cons, [shen_type_symbol, "pos"], [shen_type_cons, [shen_type_symbol, "package"], [shen_type_cons, [shen_type_symbol, "output"], [shen_type_cons, [shen_type_symbol, "out"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "open"], [shen_type_cons, [shen_type_symbol, "occurrences"], [shen_type_cons, [shen_type_symbol, "occurs_check"], [shen_type_cons, [shen_type_symbol, "n_$gt$string"], [shen_type_cons, [shen_type_symbol, "number$question$"], [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "null"], [shen_type_cons, [shen_type_symbol, "nth"], [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_symbol, "nl"], [shen_type_cons, [shen_type_symbol, "mode"], [shen_type_cons, [shen_type_symbol, "macro"], [shen_type_cons, [shen_type_symbol, "macroexpand"], [shen_type_cons, [shen_type_symbol, "maxinferences"], [shen_type_cons, [shen_type_symbol, "mapcan"], [shen_type_cons, [shen_type_symbol, "map"], [shen_type_cons, [shen_type_symbol, "make_string"], [shen_type_cons, [shen_type_symbol, "load"], [shen_type_cons, [shen_type_symbol, "loaded"], [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "lineread"], [shen_type_cons, [shen_type_symbol, "limit"], [shen_type_cons, [shen_type_symbol, "length"], [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "lazy"], [shen_type_cons, [shen_type_symbol, "lambda"], [shen_type_cons, [shen_type_symbol, "is"], [shen_type_cons, [shen_type_symbol, "intersection"], [shen_type_cons, [shen_type_symbol, "inferences"], [shen_type_cons, [shen_type_symbol, "intern"], [shen_type_cons, [shen_type_symbol, "integer$question$"], [shen_type_cons, [shen_type_symbol, "input"], [shen_type_cons, [shen_type_symbol, "input$plus$"], [shen_type_cons, [shen_type_symbol, "include"], [shen_type_cons, [shen_type_symbol, "include_all_but"], [shen_type_cons, [shen_type_symbol, "shen_in"], [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, [shen_type_symbol, "identical"], [shen_type_cons, [shen_type_symbol, "head"], [shen_type_cons, [shen_type_symbol, "hd"], [shen_type_cons, [shen_type_symbol, "hdv"], [shen_type_cons, [shen_type_symbol, "hdstr"], [shen_type_cons, [shen_type_symbol, "hash"], [shen_type_cons, [shen_type_symbol, "get"], [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "gensym"], [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "fst"], [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, [shen_type_symbol, "format"], [shen_type_cons, [shen_type_symbol, "fix"], [shen_type_cons, [shen_type_symbol, "file"], [shen_type_cons, [shen_type_symbol, "fail"], [shen_type_cons, shen_fail_obj, [shen_type_cons, [shen_type_symbol, "fail_if"], [shen_type_cons, [shen_type_symbol, "fwhen"], [shen_type_cons, [shen_type_symbol, "findall"], [shen_type_cons, false, [shen_type_cons, [shen_type_symbol, "explode"], [shen_type_cons, [shen_type_symbol, "external"], [shen_type_cons, [shen_type_symbol, "exception"], [shen_type_cons, [shen_type_symbol, "eval_without_macros"], [shen_type_cons, [shen_type_symbol, "eval"], [shen_type_cons, [shen_type_symbol, "error_to_string"], [shen_type_cons, [shen_type_symbol, "error"], [shen_type_cons, [shen_type_symbol, "empty$question$"], [shen_type_cons, [shen_type_symbol, "element$question$"], [shen_type_cons, [shen_type_symbol, "dump"], [shen_type_cons, [shen_type_symbol, "dumped"], [shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_symbol, "difference"], [shen_type_cons, [shen_type_symbol, "destroy"], [shen_type_cons, [shen_type_symbol, "defun"], [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, [shen_type_symbol, "defmacro"], [shen_type_cons, [shen_type_symbol, "defcc"], [shen_type_cons, [shen_type_symbol, "defprolog"], [shen_type_cons, [shen_type_symbol, "declare"], [shen_type_cons, [shen_type_symbol, "datatype"], [shen_type_cons, [shen_type_symbol, "cut"], [shen_type_cons, [shen_type_symbol, "cn"], [shen_type_cons, [shen_type_symbol, "cons$question$"], [shen_type_cons, [shen_type_symbol, "cons"], [shen_type_cons, [shen_type_symbol, "cond"], [shen_type_cons, [shen_type_symbol, "concat"], [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, [shen_type_symbol, "cd"], [shen_type_cons, [shen_type_symbol, "cases"], [shen_type_cons, [shen_type_symbol, "call"], [shen_type_cons, [shen_type_symbol, "close"], [shen_type_cons, [shen_type_symbol, "bind"], [shen_type_cons, [shen_type_symbol, "bound$question$"], [shen_type_cons, [shen_type_symbol, "boolean$question$"], [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "bar$excl$"], [shen_type_cons, [shen_type_symbol, "assoc"], [shen_type_cons, [shen_type_symbol, "arity"], [shen_type_cons, [shen_type_symbol, "apply"], [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "adjoin"], [shen_type_cons, [shen_type_symbol, "$lt$_address"], [shen_type_cons, [shen_type_symbol, "address_$gt$"], [shen_type_cons, [shen_type_symbol, "absvector$question$"], [shen_type_cons, [shen_type_symbol, "absvector"], [shen_type_cons, [shen_type_symbol, "abort"], [shen_type_cons, [shen_type_symbol, "intmake_string"], [shen_type_cons, [shen_type_symbol, "intoutput"], [shen_type_cons, [shen_type_symbol, "interror"], []]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]);
;

function shen_specialise(V1500) {
  if (V1500 == undefined) return shen_specialise;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$special$asterisk$"][1]] = [shen_type_cons, V1500, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$special$asterisk$"])]),
  V1500);
}
shen_specialise;

function shen_unspecialise(V1501) {
  if (V1501 == undefined) return shen_unspecialise;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$special$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_remove, V1501), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$special$asterisk$"]))),
  V1501);
}
shen_unspecialise;



//## FILE js/load.js

;

function shen_load(V1604) {
  if (V1604 == undefined) return shen_load;
  return ((function(Load) {return new Shen_tco_obj(function() {return ((function(Infs) {return new Shen_tco_obj(function() {return [shen_type_symbol, "loaded"];});})(((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])) ? shen_tail_call(shen_tail_call(shen_intoutput, "~%typechecked in ~A inferences~%"), [shen_tuple, shen_tail_call(shen_inferences, [shen_type_symbol, "$_"]), []]) : [shen_type_symbol, "shen_skip"])))
;});})(shen_tail_call((function(Start) {return new Shen_tco_obj(function() {return shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return shen_tail_call((function(Finish) {return new Shen_tco_obj(function() {return shen_tail_call((function(Time) {return new Shen_tco_obj(function() {return shen_tail_call((function(Message) {return new Shen_tco_obj(function() {return Result;});}), shen_tail_call(shen_tail_call(shen_intoutput, "~%run time: ~A secs~%"), [shen_tuple, Time, []]))
;});}), (Finish - Start))
;});}), shen_tail_call(shen_get_time, [shen_type_symbol, "run"]))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_load_help), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])), shen_tail_call(shen_read_file, V1604)))
;});}), shen_tail_call(shen_get_time, [shen_type_symbol, "run"]))
))
;
}
shen_load;

function shen_load_help(V1609) {
  if (V1609 == undefined) return shen_load_help;
  return (function lambda1436(V1610) {return (V1610 == undefined) ? lambda1436 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, V1609);})) ? (shen_tail_call(shen_map, (function lambda1431(X) {return (X == undefined) ? lambda1431 : new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "~S~%")([shen_tuple, shen_tail_call(shen_eval_without_macros, X), []]));});}))(V1610)) : ((function(RemoveSynonyms) {return new Shen_tco_obj(function() {return ((function(Table) {return new Shen_tco_obj(function() {return ((function(Assume) {return new Shen_tco_obj(function() {return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_map, (function lambda1435(V1614) {return (V1614 == undefined) ? lambda1435 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_typecheck_and_load)(V1614));});})), RemoveSynonyms);}, function(E) {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unwind_types), E), Table);});});});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1434(V1613) {return (V1613 == undefined) ? lambda1434 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_assumetype)(V1613));});})), Table)))
;});})(shen_tail_call(shen_tail_call(shen_mapcan, (function lambda1433(V1612) {return (V1612 == undefined) ? lambda1433 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_typetable)(V1612));});})), RemoveSynonyms)))
;});})(shen_tail_call(shen_tail_call(shen_mapcan, (function lambda1432(V1611) {return (V1611 == undefined) ? lambda1432 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_remove_synonyms)(V1611));});})), V1610)))
);});});
}
shen_load_help;

function shen_remove_synonyms(V1615) {
  if (V1615 == undefined) return shen_remove_synonyms;
  return (((shen_is_type_js(V1615, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_synonyms_help"], V1615[1]);}))) ? (shen_tail_call(shen_eval, V1615),
  []) : [shen_type_cons, V1615, []]);
}
shen_remove_synonyms;

function shen_typecheck_and_load(V1616) {
  if (V1616 == undefined) return shen_typecheck_and_load;
  return (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_get_fn_js(shen_typecheck_and_evaluate), V1616)(shen_tail_call(shen_gensym, [shen_type_symbol, "A"]))));
}
shen_typecheck_and_load;

function shen_typetable(V1621) {
  if (V1621 == undefined) return shen_typetable;
  return (((shen_is_type_js(V1621, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V1621[1]);}) && shen_is_type_js(V1621[2], shen_type_cons)))) ? ((function(Sig) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Sig, shen_fail_obj);})) ? (shen_tail_call(shen_interror, "~A lacks a proper signature.~%")([shen_tuple, V1621[2][1], []])) : [shen_type_cons, [shen_type_cons, V1621[2][1], Sig], []]);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, (function lambda1437(V1622) {return (V1622 == undefined) ? lambda1437 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$sig$plus$rest$gt$)(V1622));});})), V1621[2][2]), [])))
 : []);
}
shen_typetable;

function shen_assumetype(V1623) {
  if (V1623 == undefined) return shen_assumetype;
  return ((shen_is_type_js(V1623, shen_type_cons)) ? (shen_tail_call(declare, V1623[1])(V1623[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_assumetype"])));
}
shen_assumetype;

function shen_unwind_types(V1628) {
  if (V1628 == undefined) return shen_unwind_types;
  return (function lambda1438(V1629) {return (V1629 == undefined) ? lambda1438 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V1629))) ? (shen_simple_error(shen_tail_call(shen_error_to_string, V1628))) : (((shen_is_type_js(V1629, shen_type_cons) && shen_is_type_js(V1629[1], shen_type_cons))) ? (shen_tail_call(shen_get_fn_js(shen_remtype), V1629[1][1]),
  (shen_tail_call(shen_get_fn_js(shen_unwind_types), V1628)(V1629[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_unwind_types"]))));});});
}
shen_unwind_types;

function shen_remtype(V1630) {
  if (V1630 == undefined) return shen_remtype;
  return ((shen_globals[[shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_remove, V1630), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"]))),
  V1630);
}
shen_remtype;

function shen_$lt$sig$plus$rest$gt$(V1631) {
  if (V1631 == undefined) return shen_$lt$sig$plus$rest$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$signature$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature$gt$);}))) ? shen_tail_call((function(Parse$_$lt$any$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$any$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$any$gt$)), shen_tail_call(shen_snd, Parse$_$lt$signature$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$any$gt$), Parse$_$lt$signature$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature$gt$), V1631))
))
;
}
shen_$lt$sig$plus$rest$gt$;

function shen_dump(V1632) {
  if (V1632 == undefined) return shen_dump;
  return (function lambda1440(V1633) {return (V1633 == undefined) ? lambda1440 : new Shen_tco_obj(function() {return ((function(Shen) {return new Shen_tco_obj(function() {return ((function(KL) {return new Shen_tco_obj(function() {return ((function(ObjectFile) {return new Shen_tco_obj(function() {return ((function(Stream) {return new Shen_tco_obj(function() {return ((function(Dump) {return new Shen_tco_obj(function() {return ((function(Close) {return new Shen_tco_obj(function() {return ObjectFile;});})(shen_tail_call(shen_close, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_dump_target), Stream), V1633), KL)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), ObjectFile), [shen_type_symbol, "out"])))
;});})((V1632 + ("." + V1633))))
;});})(shen_tail_call(shen_tail_call(shen_map, (function lambda1439(V1634) {return (V1634 == undefined) ? lambda1439 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_shen_out)(V1634));});})), Shen)))
;});})(shen_tail_call(shen_read_file, V1632)))
;});});
}
shen_dump;

function shen_shen_out(V1635) {
  if (V1635 == undefined) return shen_shen_out;
  return (((shen_is_type_js(V1635, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V1635[1]);}) && shen_is_type_js(V1635[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_shen_$gt$kl), V1635[2][1])(V1635[2][2])) : V1635);
}
shen_shen_out;

function shen_dump_target(V1644) {
  if (V1644 == undefined) return shen_dump_target;
  return (function lambda1443(V1645) {return (V1645 == undefined) ? lambda1443 : new Shen_tco_obj(function() {return (function lambda1442(V1646) {return (V1646 == undefined) ? lambda1442 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("kl", V1645);})) ? (shen_tail_call(shen_get_fn_js(shen_write_object_code_to_file), V1644)(V1646)) : ((shen_tail_call(function() {return shen_equal$question$_js("cl", V1645);})) ? (shen_tail_call(shen_get_fn_js(shen_write_object_code_to_file), V1644)(shen_tail_call(shen_tail_call(shen_map, (function lambda1441(X) {return (X == undefined) ? lambda1441 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_kl_to_lisp), [])(X));});})), V1646))) : (shen_tail_call(shen_interror, "~A is not known as a platform~%")([shen_tuple, V1645, []]))));});});});});
}
shen_dump_target;

function shen_write_object_code_to_file(V1647) {
  if (V1647 == undefined) return shen_write_object_code_to_file;
  return (function lambda1445(V1648) {return (V1648 == undefined) ? lambda1445 : new Shen_tco_obj(function() {return (shen_tail_call(shen_map, (function lambda1444(X) {return (X == undefined) ? lambda1444 : new Shen_tco_obj(function() {return ((function(String) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_pr, String)(V1647));});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~R~%~%"), [shen_tuple, X, []])))
;});}))(V1648));});});
}
shen_write_object_code_to_file;

function shen_write_to_file(V1649) {
  if (V1649 == undefined) return shen_write_to_file;
  return (function lambda1446(V1650) {return (V1650 == undefined) ? lambda1446 : new Shen_tco_obj(function() {return ((function(AbsPath) {return new Shen_tco_obj(function() {return ((function(Stream) {return new Shen_tco_obj(function() {return ((function(String) {return new Shen_tco_obj(function() {return ((function(Write) {return new Shen_tco_obj(function() {return ((function(Close) {return new Shen_tco_obj(function() {return V1650;});})(shen_tail_call(shen_close, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_pr, String), Stream)))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~S~%~%"), [shen_tuple, V1650, []])))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), AbsPath), [shen_type_symbol, "out"])))
;});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~A~A"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$home_directory$asterisk$"]), [shen_tuple, V1649, []]])))
;});});
}
shen_write_to_file;



//## FILE js/macros.js

;

function shen_macroexpand(V509) {
  if (V509 == undefined) return shen_macroexpand;
  return (shen_tail_call(shen_get_fn_js(shen_compose), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$macros$asterisk$"]))(V509));
}
shen_macroexpand;

function shen_macroexpand(V510) {
  if (V510 == undefined) return shen_macroexpand;
  return ((function(Y) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V510, Y);})) ? V510 : (shen_tail_call(shen_get_fn_js(shen_walk), [shen_type_symbol, "macroexpand"])(Y)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_compose), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$macros$asterisk$"])), V510)))
;
}
shen_macroexpand;

(shen_globals[[shen_type_symbol, "$asterisk$macros$asterisk$"][1]] = [shen_type_cons, [shen_type_symbol, "shen_timer_macro"], [shen_type_cons, [shen_type_symbol, "shen_cases_macro"], [shen_type_cons, [shen_type_symbol, "shen_abs_macro"], [shen_type_cons, [shen_type_symbol, "shen_put$slash$get_macro"], [shen_type_cons, [shen_type_symbol, "shen_compile_macro"], [shen_type_cons, [shen_type_symbol, "shen_yacc_macro"], [shen_type_cons, [shen_type_symbol, "shen_datatype_macro"], [shen_type_cons, [shen_type_symbol, "shen_let_macro"], [shen_type_cons, [shen_type_symbol, "shen_assoc_macro"], [shen_type_cons, [shen_type_symbol, "shen_i$slash$o_macro"], [shen_type_cons, [shen_type_symbol, "shen_prolog_macro"], [shen_type_cons, [shen_type_symbol, "shen_synonyms_macro"], [shen_type_cons, [shen_type_symbol, "shen_nl_macro"], [shen_type_cons, [shen_type_symbol, "shen_vector_macro"], [shen_type_cons, [shen_type_symbol, "shen_$at$s_macro"], [shen_type_cons, [shen_type_symbol, "shen_defmacro_macro"], [shen_type_cons, [shen_type_symbol, "shen_defprolog_macro"], [shen_type_cons, [shen_type_symbol, "shen_function_macro"], []]]]]]]]]]]]]]]]]]]);

function shen_compose(V511) {
  if (V511 == undefined) return shen_compose;
  return (function lambda1447(V512) {return (V512 == undefined) ? lambda1447 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V511))) ? V512 : ((shen_is_type_js(V511, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_compose), V511[2])(shen_tail_call(V511[1], V512))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_compose"]))));});});
}
shen_compose;

function shen_compile_macro(V513) {
  if (V513 == undefined) return shen_compile_macro;
  return (((shen_is_type_js(V513, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "compile"], V513[1]);}) && (shen_is_type_js(V513[2], shen_type_cons) && (shen_is_type_js(V513[2][2], shen_type_cons) && (shen_empty$question$_js(V513[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, V513[2][1], [shen_type_cons, V513[2][2][1], [shen_type_cons, [], []]]]] : V513);
}
shen_compile_macro;

function shen_prolog_macro(V514) {
  if (V514 == undefined) return shen_prolog_macro;
  return (((shen_is_type_js(V514, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "prolog$question$"], V514[1]);}))) ? [shen_type_cons, [shen_type_symbol, "shen_intprolog"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_prolog_form), V514[2]), []]] : V514);
}
shen_prolog_macro;

function shen_defprolog_macro(V515) {
  if (V515 == undefined) return shen_defprolog_macro;
  return (((shen_is_type_js(V515, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defprolog"], V515[1]);}) && shen_is_type_js(V515[2], shen_type_cons)))) ? (shen_tail_call(shen_tail_call(shen_compile, (function lambda1448(V516) {return (V516 == undefined) ? lambda1448 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$defprolog$gt$)(V516));});})), V515[2])((function lambda1449(Y) {return (Y == undefined) ? lambda1449 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_prolog_error), V515[2][1])(Y));});}))) : V515);
}
shen_defprolog_macro;

function shen_prolog_form(V517) {
  if (V517 == undefined) return shen_prolog_form;
  return (shen_get_fn_js(shen_cons$_form)(shen_tail_call(shen_tail_call(shen_map, (function lambda1450(V518) {return (V518 == undefined) ? lambda1450 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_cons$_form)(V518));});})), V517)));
}
shen_prolog_form;

function shen_datatype_macro(V519) {
  if (V519 == undefined) return shen_datatype_macro;
  return (((shen_is_type_js(V519, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "datatype"], V519[1]);}) && shen_is_type_js(V519[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "shen_process_datatype"], [shen_type_cons, V519[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "compile"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "shen_$lt$datatype_rules$gt$"], []]], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V519[2][2]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "shen_datatype_error"], []]], []]]]], []]]] : V519);
}
shen_datatype_macro;

function shen_defmacro_macro(V520) {
  if (V520 == undefined) return shen_defmacro_macro;
  return (((shen_is_type_js(V520, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defmacro"], V520[1]);}) && shen_is_type_js(V520[2], shen_type_cons)))) ? ((function(Macro) {return new Shen_tco_obj(function() {return ((function(Declare) {return new Shen_tco_obj(function() {return ((function(Package) {return new Shen_tco_obj(function() {return Package;});})([shen_type_cons, [shen_type_symbol, "package"], [shen_type_cons, [shen_type_symbol, "null"], [shen_type_cons, [], [shen_type_cons, Declare, [shen_type_cons, Macro, []]]]]]))
;});})([shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "adjoin"], [shen_type_cons, V520[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], []]], []]]], []]]], [shen_type_cons, [shen_type_symbol, "macro"], []]]]))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, [shen_type_symbol, "shen_$lt$defmacro$gt$"]), V520[2]), [])))
 : V520);
}
shen_defmacro_macro;

function shen_defmacro_macro(V521) {
  if (V521 == undefined) return shen_defmacro_macro;
  return (((shen_is_type_js(V521, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defmacro"], V521[1]);}) && shen_is_type_js(V521[2], shen_type_cons)))) ? ((function(Macro) {return new Shen_tco_obj(function() {return ((function(Declare) {return new Shen_tco_obj(function() {return ((function(Package) {return new Shen_tco_obj(function() {return Package;});})([shen_type_cons, [shen_type_symbol, "package"], [shen_type_cons, [shen_type_symbol, "null"], [shen_type_cons, [], [shen_type_cons, Declare, [shen_type_cons, Macro, []]]]]]))
;});})([shen_type_cons, [shen_type_symbol, "shen_do"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "set"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "adjoin"], [shen_type_cons, V521[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "$asterisk$macros$asterisk$"], []]], []]]], []]]], [shen_type_cons, [shen_type_symbol, "macro"], []]]]))
;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, V521[2][1], shen_tail_call(shen_tail_call(shen_append, V521[2][2]), [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "X"], []]]])]]))
 : V521);
}
shen_defmacro_macro;

function shen_$lt$defmacro$gt$(V522) {
  if (V522 == undefined) return shen_$lt$defmacro$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$name$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$name$gt$);}))) ? shen_tail_call((function(Parse$_$lt$macrorules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macrorules$gt$)), [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$name$gt$), shen_tail_call(shen_snd, Parse$_$lt$macrorules$gt$)]]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorules$gt$), Parse$_$lt$name$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$name$gt$), V522))
))
;
}
shen_$lt$defmacro$gt$;

function shen_$lt$macrorules$gt$(V523) {
  if (V523 == undefined) return shen_$lt$macrorules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$macrorule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorule$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macrorule$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macrorule$gt$)), [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, [shen_type_symbol, "X"], []]]])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorule$gt$), V523))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$macrorule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$macrorules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macrorules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macrorules$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macrorule$gt$)), shen_tail_call(shen_snd, Parse$_$lt$macrorules$gt$))) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorules$gt$), Parse$_$lt$macrorule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macrorule$gt$), V523))
))
;
}
shen_$lt$macrorules$gt$;

function shen_$lt$macrorule$gt$(V524) {
  if (V524 == undefined) return shen_$lt$macrorule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "$lt$_"], shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "$lt$_"], shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)), [shen_type_cons, [shen_type_symbol, "where"], shen_tail_call(shen_snd, Parse$_$lt$guard$gt$)])])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "_$gt$"], shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$macroaction$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$macroaction$gt$);}))) ? (((shen_is_type_js(shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), [shen_type_cons, [shen_type_symbol, "_$gt$"], shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$)), [shen_type_cons, [shen_type_symbol, "where"], shen_tail_call(shen_snd, Parse$_$lt$guard$gt$)])])) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$macroaction$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$macroaction$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$macroaction$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$patterns$gt$)[2]), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$))))
 : shen_fail_obj) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V524))
))
;
}
shen_$lt$macrorule$gt$;

function shen_$lt$macroaction$gt$(V525) {
  if (V525 == undefined) return shen_$lt$macroaction$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$action$gt$)), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_walk"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "shen_function"], [shen_type_cons, [shen_type_symbol, "macroexpand"], []]], [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$action$gt$), []]]], []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), V525))
))
;
}
shen_$lt$macroaction$gt$;

function shen_$at$s_macro(V526) {
  if (V526 == undefined) return shen_$at$s_macro;
  return (((shen_is_type_js(V526, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V526[1]);}) && (shen_is_type_js(V526[2], shen_type_cons) && (shen_is_type_js(V526[2][2], shen_type_cons) && shen_is_type_js(V526[2][2][2], shen_type_cons)))))) ? [shen_type_cons, [shen_type_symbol, "$at$s"], [shen_type_cons, V526[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_$at$s_macro), [shen_type_cons, [shen_type_symbol, "$at$s"], V526[2][2]]), []]]] : (((shen_is_type_js(V526, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V526[1]);}) && (shen_is_type_js(V526[2], shen_type_cons) && (shen_is_type_js(V526[2][2], shen_type_cons) && ((shen_empty$question$_js(V526[2][2][2])) && (typeof(V526[2][1]) == 'string'))))))) ? ((function(E) {return new Shen_tco_obj(function() {return (((shen_tail_call(shen_length, E) > 1)) ? (shen_get_fn_js(shen_$at$s_macro)([shen_type_cons, [shen_type_symbol, "$at$s"], shen_tail_call(shen_tail_call(shen_append, E), V526[2][2])])) : V526);});})(shen_tail_call(shen_explode, V526[2][1])))
 : V526));
}
shen_$at$s_macro;

function shen_synonyms_macro(V527) {
  if (V527 == undefined) return shen_synonyms_macro;
  return (((shen_is_type_js(V527, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "synonyms"], V527[1]);}))) ? [shen_type_cons, [shen_type_symbol, "shen_synonyms_help"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_rcons$_form), V527[2]), []]] : V527);
}
shen_synonyms_macro;

function shen_nl_macro(V528) {
  if (V528 == undefined) return shen_nl_macro;
  return (((shen_is_type_js(V528, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "nl"], V528[1]);}) && (shen_empty$question$_js(V528[2]))))) ? [shen_type_cons, [shen_type_symbol, "nl"], [shen_type_cons, 1, []]] : V528);
}
shen_nl_macro;

function shen_vector_macro(V529) {
  if (V529 == undefined) return shen_vector_macro;
  return ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_vector, 0), V529);})) ? [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, 0, []]] : V529);
}
shen_vector_macro;

function shen_yacc_macro(V530) {
  if (V530 == undefined) return shen_yacc_macro;
  return (((shen_is_type_js(V530, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "defcc"], V530[1]);}) && shen_is_type_js(V530[2], shen_type_cons)))) ? (shen_tail_call(shen_get_fn_js(shen_yacc_$gt$shen), V530[2][1])(V530[2][2])) : V530);
}
shen_yacc_macro;

function shen_assoc_macro(V531) {
  if (V531 == undefined) return shen_assoc_macro;
  return (((shen_is_type_js(V531, shen_type_cons) && (shen_is_type_js(V531[2], shen_type_cons) && (shen_is_type_js(V531[2][2], shen_type_cons) && (shen_is_type_js(V531[2][2][2], shen_type_cons) && shen_tail_call(shen_tail_call(shen_element$question$, V531[1]), [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, [shen_type_symbol, "$at$v"], [shen_type_cons, [shen_type_symbol, "append"], [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, [shen_type_symbol, "or"], [shen_type_cons, [shen_type_symbol, "$plus$"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "shen_do"], []]]]]]]]])))))) ? [shen_type_cons, V531[1], [shen_type_cons, V531[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_assoc_macro), [shen_type_cons, V531[1], V531[2][2]]), []]]] : V531);
}
shen_assoc_macro;

function shen_let_macro(V532) {
  if (V532 == undefined) return shen_let_macro;
  return (((shen_is_type_js(V532, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V532[1]);}) && (shen_is_type_js(V532[2], shen_type_cons) && (shen_is_type_js(V532[2][2], shen_type_cons) && (shen_is_type_js(V532[2][2][2], shen_type_cons) && shen_is_type_js(V532[2][2][2][2], shen_type_cons))))))) ? [shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, V532[2][1], [shen_type_cons, V532[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_let_macro), [shen_type_cons, [shen_type_symbol, "let"], V532[2][2][2]]), []]]]] : V532);
}
shen_let_macro;

function shen_abs_macro(V533) {
  if (V533 == undefined) return shen_abs_macro;
  return (((shen_is_type_js(V533, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V533[1]);}) && (shen_is_type_js(V533[2], shen_type_cons) && (shen_is_type_js(V533[2][2], shen_type_cons) && shen_is_type_js(V533[2][2][2], shen_type_cons)))))) ? [shen_type_cons, [shen_type_symbol, "lambda"], [shen_type_cons, V533[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_abs_macro), [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], V533[2][2]]), []]]] : (((shen_is_type_js(V533, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$slash$$dot$"], V533[1]);}) && (shen_is_type_js(V533[2], shen_type_cons) && (shen_is_type_js(V533[2][2], shen_type_cons) && (shen_empty$question$_js(V533[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "lambda"], V533[2]] : V533));
}
shen_abs_macro;

function shen_cases_macro(V536) {
  if (V536 == undefined) return shen_cases_macro;
  return (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(true, V536[2][1]);}) && shen_is_type_js(V536[2][2], shen_type_cons)))))) ? V536[2][2][1] : (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && (shen_is_type_js(V536[2][2], shen_type_cons) && (shen_empty$question$_js(V536[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V536[2][1], [shen_type_cons, V536[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_i$slash$o_macro), [shen_type_cons, [shen_type_symbol, "error"], [shen_type_cons, "error: cases exhausted~%", []]]), []]]]] : (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && shen_is_type_js(V536[2][2], shen_type_cons))))) ? [shen_type_cons, [shen_type_symbol, "shen_if"], [shen_type_cons, V536[2][1], [shen_type_cons, V536[2][2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_cases_macro), [shen_type_cons, [shen_type_symbol, "cases"], V536[2][2][2]]), []]]]] : (((shen_is_type_js(V536, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cases"], V536[1]);}) && (shen_is_type_js(V536[2], shen_type_cons) && (shen_empty$question$_js(V536[2][2])))))) ? (shen_tail_call(shen_interror, "error: odd number of case elements~%")([])) : V536))));
}
shen_cases_macro;

function shen_timer_macro(V537) {
  if (V537 == undefined) return shen_timer_macro;
  return (((shen_is_type_js(V537, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "time"], V537[1]);}) && (shen_is_type_js(V537[2], shen_type_cons) && (shen_empty$question$_js(V537[2][2])))))) ? (shen_get_fn_js(shen_let_macro)([shen_type_cons, [shen_type_symbol, "let"], [shen_type_cons, [shen_type_symbol, "Start"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Result"], [shen_type_cons, V537[2][1], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "get_time"], [shen_type_cons, [shen_type_symbol, "run"], []]], [shen_type_cons, [shen_type_symbol, "Time"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "_"], [shen_type_cons, [shen_type_symbol, "Finish"], [shen_type_cons, [shen_type_symbol, "Start"], []]]], [shen_type_cons, [shen_type_symbol, "Message"], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_i$slash$o_macro), [shen_type_cons, [shen_type_symbol, "output"], [shen_type_cons, "~%run time: ~A secs~%", [shen_type_cons, [shen_type_symbol, "Time"], []]]]), [shen_type_cons, [shen_type_symbol, "Result"], []]]]]]]]]]]]])) : V537);
}
shen_timer_macro;

function shen_i$slash$o_macro(V538) {
  if (V538 == undefined) return shen_i$slash$o_macro;
  return (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "output"], V538[1]);}) && shen_is_type_js(V538[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "intoutput"], [shen_type_cons, V538[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V538[2][2]), []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "make_string"], V538[1]);}) && shen_is_type_js(V538[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "intmake_string"], [shen_type_cons, V538[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V538[2][2]), []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "error"], V538[1]);}) && shen_is_type_js(V538[2], shen_type_cons)))) ? [shen_type_cons, [shen_type_symbol, "interror"], [shen_type_cons, V538[2][1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V538[2][2]), []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "pr"], V538[1]);}) && (shen_is_type_js(V538[2], shen_type_cons) && (shen_empty$question$_js(V538[2][2])))))) ? [shen_type_cons, [shen_type_symbol, "pr"], [shen_type_cons, V538[2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stinput"], [shen_type_cons, 0, []]], []]]] : (((shen_is_type_js(V538, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "read_byte"], V538[1]);}) && (shen_empty$question$_js(V538[2]))))) ? [shen_type_cons, [shen_type_symbol, "read_byte"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stinput"], [shen_type_cons, 0, []]], []]] : V538)))));
}
shen_i$slash$o_macro;

function shen_tuple_up(V539) {
  if (V539 == undefined) return shen_tuple_up;
  return ((shen_is_type_js(V539, shen_type_cons)) ? [shen_type_cons, [shen_type_symbol, "$at$p"], [shen_type_cons, V539[1], [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_tuple_up), V539[2]), []]]] : V539);
}
shen_tuple_up;

function shen_put$slash$get_macro(V540) {
  if (V540 == undefined) return shen_put$slash$get_macro;
  return (((shen_is_type_js(V540, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "put"], V540[1]);}) && (shen_is_type_js(V540[2], shen_type_cons) && (shen_is_type_js(V540[2][2], shen_type_cons) && (shen_is_type_js(V540[2][2][2], shen_type_cons) && (shen_empty$question$_js(V540[2][2][2][2])))))))) ? [shen_type_cons, [shen_type_symbol, "put"], [shen_type_cons, V540[2][1], [shen_type_cons, V540[2][2][1], [shen_type_cons, V540[2][2][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"], []]], []]]]]] : (((shen_is_type_js(V540, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "get"], V540[1]);}) && (shen_is_type_js(V540[2], shen_type_cons) && (shen_is_type_js(V540[2][2], shen_type_cons) && (shen_empty$question$_js(V540[2][2][2]))))))) ? [shen_type_cons, [shen_type_symbol, "get"], [shen_type_cons, V540[2][1], [shen_type_cons, V540[2][2][1], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"], []]], []]]]] : V540));
}
shen_put$slash$get_macro;

function shen_function_macro(V541) {
  if (V541 == undefined) return shen_function_macro;
  return (((shen_is_type_js(V541, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_function"], V541[1]);}) && (shen_is_type_js(V541[2], shen_type_cons) && (shen_empty$question$_js(V541[2][2])))))) ? (shen_tail_call(shen_get_fn_js(shen_function_abstraction), V541[2][1])(shen_tail_call(shen_arity, V541[2][1]))) : V541);
}
shen_function_macro;

function shen_function_abstraction(V542) {
  if (V542 == undefined) return shen_function_abstraction;
  return (function lambda1451(V543) {return (V543 == undefined) ? lambda1451 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V543);})) ? [shen_type_cons, [shen_type_symbol, "freeze"], [shen_type_cons, V542, []]] : ((shen_tail_call(function() {return shen_equal$question$_js(-1, V543);})) ? V542 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_function_abstraction_help), V542), V543)([]))));});});
}
shen_function_abstraction;

function shen_function_abstraction_help(V544) {
  if (V544 == undefined) return shen_function_abstraction_help;
  return (function lambda1453(V545) {return (V545 == undefined) ? lambda1453 : new Shen_tco_obj(function() {return (function lambda1452(V546) {return (V546 == undefined) ? lambda1452 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V545);})) ? [shen_type_cons, V544, V546] : ((function(X) {return new Shen_tco_obj(function() {return [shen_type_cons, [shen_type_symbol, "$slash$$dot$"], [shen_type_cons, X, [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_function_abstraction_help), V544), (V545 - 1)), shen_tail_call(shen_tail_call(shen_append, V546), [shen_type_cons, X, []])), []]]];});})(shen_tail_call(shen_gensym, [shen_type_symbol, "V"])))
);});});});});
}
shen_function_abstraction_help;



//## FILE js/types.js

;

function declare(V1651) {
  if (V1651 == undefined) return declare;
  return (function lambda1773(V1652) {return (V1652 == undefined) ? lambda1773 : new Shen_tco_obj(function() {return ((function(Record) {return new Shen_tco_obj(function() {return ((function(Variancy) {return new Shen_tco_obj(function() {return ((function(Type) {return new Shen_tco_obj(function() {return ((function(F$asterisk$) {return new Shen_tco_obj(function() {return ((function(Parameters) {return new Shen_tco_obj(function() {return ((function(Clause) {return new Shen_tco_obj(function() {return ((function(AUM$_instruction) {return new Shen_tco_obj(function() {return ((function(Code) {return new Shen_tco_obj(function() {return ((function(ShenDef) {return new Shen_tco_obj(function() {return ((function(Eval) {return new Shen_tco_obj(function() {return V1651;});})(shen_tail_call(shen_eval_without_macros, ShenDef)))
;});})([shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, F$asterisk$, shen_tail_call(shen_tail_call(shen_append, Parameters), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, [shen_type_symbol, "ProcessN"], [shen_type_cons, [shen_type_symbol, "Continuation"], []]]), [shen_type_cons, [shen_type_symbol, "_$gt$"], [shen_type_cons, Code, []]]))]]))
;});})(shen_tail_call(shen_get_fn_js(shen_aum$_to$_shen), AUM$_instruction)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_aum), Clause), Parameters)))
;});})([shen_type_cons, [shen_type_cons, F$asterisk$, [shen_type_cons, [shen_type_symbol, "X"], []]], [shen_type_cons, [shen_type_symbol, "$colon$_"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "unify$excl$"], [shen_type_cons, [shen_type_symbol, "X"], [shen_type_cons, Type, []]]], []], []]]]))
;});})(shen_tail_call(shen_get_fn_js(shen_parameters), 1)))
;});})(shen_tail_call(shen_tail_call(shen_concat, [shen_type_symbol, "shen_type_signature_of_"]), V1651)))
;});})(shen_tail_call(shen_get_fn_js(shen_rcons$_form), V1652)))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_variancy_test), V1651), V1652);}, function(E) {return [shen_type_symbol, "shen_skip"];})))
;});})((shen_globals[[shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"][1]] = shen_tail_call(shen_tail_call(shen_adjoin, V1651), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"])))))
;});});
}
declare;

function shen_variancy_test(V1653) {
  if (V1653 == undefined) return shen_variancy_test;
  return (function lambda1774(V1654) {return (V1654 == undefined) ? lambda1774 : new Shen_tco_obj(function() {return ((function(TypeF) {return new Shen_tco_obj(function() {return ((function(Check) {return new Shen_tco_obj(function() {return [shen_type_symbol, "shen_skip"];});})(((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], TypeF);})) ? [shen_type_symbol, "shen_skip"] : ((shen_tail_call(shen_tail_call(shen_get_fn_js(shen_variant$question$), TypeF), V1654)) ? [shen_type_symbol, "shen_skip"] : shen_tail_call(shen_tail_call(shen_intoutput, "warning: changing the type of ~A may create errors~%"), [shen_tuple, V1653, []])))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_typecheck), V1653), [shen_type_symbol, "B"])))
;});});
}
shen_variancy_test;

function shen_variant$question$(V1663) {
  if (V1663 == undefined) return shen_variant$question$;
  return (function lambda1775(V1664) {return (V1664 == undefined) ? lambda1775 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V1664, V1663);})) ? true : (((shen_is_type_js(V1663, shen_type_cons) && (shen_is_type_js(V1664, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V1664[1], V1663[1]);})))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), V1663[2])(V1664[2])) : (((shen_is_type_js(V1663, shen_type_cons) && (shen_is_type_js(V1664, shen_type_cons) && (shen_tail_call(shen_get_fn_js(shen_pvar$question$), V1663[1]) && shen_tail_call(shen_variable$question$, V1664[1]))))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, [shen_type_symbol, "shen_a"]), V1663[1]), V1663[2]))(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, [shen_type_symbol, "shen_a"]), V1664[1]), V1664[2]))) : (((shen_is_type_js(V1663, shen_type_cons) && (shen_is_type_js(V1663[1], shen_type_cons) && (shen_is_type_js(V1664, shen_type_cons) && shen_is_type_js(V1664[1], shen_type_cons))))) ? (shen_tail_call(shen_get_fn_js(shen_variant$question$), shen_tail_call(shen_tail_call(shen_append, V1663[1]), V1663[2]))(shen_tail_call(shen_tail_call(shen_append, V1664[1]), V1664[2]))) : false))));});});
}
shen_variant$question$;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "absvector$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "and"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "append"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "apply"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "arity"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "assoc"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "boolean$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "bound$question$"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "cd"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "close"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "cn"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "concat"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "cons$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "destroy"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "difference"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "shen_do"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "B"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "dump"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "element$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "empty$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "interror"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "error_to_string"]), [shen_type_cons, [shen_type_symbol, "exception"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "explode"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "string"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "fail_if"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "fix"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "format"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "out"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "freeze"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "lazy"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "fst"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "gensym"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$lt$_vector"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "vector_$gt$"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "vector"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "get_time"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "hash"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "head"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "hdv"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "hdstr"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "shen_if"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "include"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "include_all_but"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "inferences"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "integer$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intersection"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "length"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "limit"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "load"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intmake_string"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intern"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "map"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "mapcan"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "maxinferences"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "n_$gt$string"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "nl"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "not"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "nth"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "number$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "occurrences"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "B"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "occurs_check"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "or"]), [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "boolean"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "intoutput"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "pos"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "pr"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "out"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "print"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "profile"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "preclude"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "profile_results"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "preclude_all_but"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "read_byte"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "shen_in"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "read_file_as_bytelist"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "number"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "read_file_as_string"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "remove"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "reverse"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "simple_error"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "snd"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "specialise"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "spy"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "step"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "stinput"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, [shen_type_symbol, "B"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "string$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "sum"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "number"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "str"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "string_$gt$n"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "symbol$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "systemf"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "symbol"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tail"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tlstr"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tlv"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tc"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tc$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "thaw"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "lazy"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "track"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "trap_error"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "exception"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "tuple$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "union"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, [shen_type_symbol, "A"], []]], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "unprofile"]), [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "B"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "untrack"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "unspecialise"]), [shen_type_cons, [shen_type_symbol, "symbol"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "symbol"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "variable$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "vector$question$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "version"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "string"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "write_to_file"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "A"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "y_or_n$question$"]), [shen_type_cons, [shen_type_symbol, "string"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$gt$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$lt$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$gt$$eq$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$lt$$eq$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$eq$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$plus$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$slash$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "_"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$asterisk$"]), [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "number"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "number"], []]]], []]]]);
;

shen_tail_call(shen_tail_call(declare, [shen_type_symbol, "$eq$$eq$"]), [shen_type_cons, [shen_type_symbol, "A"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "B"], [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, [shen_type_symbol, "boolean"], []]]], []]]]);
;



//## FILE js/t-star.js

;

function shen_typecheck(V761) {
  if (V761 == undefined) return shen_typecheck;
  return (function lambda1684(V762) {return (V762 == undefined) ? lambda1684 : new Shen_tco_obj(function() {return ((function(Curry) {return new Shen_tco_obj(function() {return ((function(ProcessN) {return new Shen_tco_obj(function() {return ((function(Type) {return new Shen_tco_obj(function() {return ((function(Continuation) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Curry), Type), []), ProcessN)(Continuation));});})((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_return, Type), ProcessN)([shen_type_symbol, "shen_void"]));});})))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_insert_prolog_variables), shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_get_fn_js(shen_curry_type), V762))), ProcessN)))
;});})(shen_tail_call(shen_get_fn_js(shen_start_new_prolog_process))))
;});})(shen_tail_call(shen_get_fn_js(shen_curry), V761)))
;});});
}
shen_typecheck;

function shen_curry(V763) {
  if (V763 == undefined) return shen_curry;
  return (((shen_is_type_js(V763, shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_special$question$), V763[1]))) ? [shen_type_cons, V763[1], shen_tail_call(shen_tail_call(shen_map, (function lambda1685(X) {return (X == undefined) ? lambda1685 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_curry)(X));});})), V763[2])] : (((shen_is_type_js(V763, shen_type_cons) && (shen_is_type_js(V763[2], shen_type_cons) && shen_tail_call(shen_get_fn_js(shen_extraspecial$question$), V763[1])))) ? V763 : (((shen_is_type_js(V763, shen_type_cons) && (shen_is_type_js(V763[2], shen_type_cons) && shen_is_type_js(V763[2][2], shen_type_cons)))) ? (shen_get_fn_js(shen_curry)([shen_type_cons, [shen_type_cons, V763[1], [shen_type_cons, V763[2][1], []]], V763[2][2]])) : (((shen_is_type_js(V763, shen_type_cons) && (shen_is_type_js(V763[2], shen_type_cons) && (shen_empty$question$_js(V763[2][2]))))) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry), V763[1]), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_curry), V763[2][1]), []]] : V763))));
}
shen_curry;

function shen_special$question$(V764) {
  if (V764 == undefined) return shen_special$question$;
  return (shen_tail_call(shen_element$question$, V764)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$special$asterisk$"])));
}
shen_special$question$;

function shen_extraspecial$question$(V765) {
  if (V765 == undefined) return shen_extraspecial$question$;
  return (shen_tail_call(shen_element$question$, V765)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$extraspecial$asterisk$"])));
}
shen_extraspecial$question$;

function shen_normalise_type(V766) {
  if (V766 == undefined) return shen_normalise_type;
  return (shen_tail_call(shen_fix, (function lambda1686(X) {return (X == undefined) ? lambda1686 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_normalise_type_help)(X));});}))(V766));
}
shen_normalise_type;

function shen_normalise_type_help(V767) {
  if (V767 == undefined) return shen_normalise_type_help;
  return ((shen_is_type_js(V767, shen_type_cons)) ? (shen_get_fn_js(shen_normalise_X)(shen_tail_call(shen_tail_call(shen_map, (function lambda1687(X) {return (X == undefined) ? lambda1687 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_normalise_type_help)(X));});})), V767))) : (shen_get_fn_js(shen_normalise_X)(V767)));
}
shen_normalise_type_help;

function shen_normalise_X(V768) {
  if (V768 == undefined) return shen_normalise_X;
  return ((function(Val) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(Val))) ? V768 : Val[2]);});})(shen_tail_call(shen_tail_call(shen_assoc, V768), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$synonyms$asterisk$"]))))
;
}
shen_normalise_X;

function shen_t$asterisk$(V769) {
  if (V769 == undefined) return shen_t$asterisk$;
  return (function lambda1690(V770) {return (V770 == undefined) ? lambda1690 : new Shen_tco_obj(function() {return (function lambda1689(V771) {return (V771 == undefined) ? lambda1689 : new Shen_tco_obj(function() {return (function lambda1688(V772) {return (V772 == undefined) ? lambda1688 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Hyps) {return new Shen_tco_obj(function() {return shen_tail_call((function(Datatypes) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_show), V769), Hyps), V771), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Datatypes), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])), V771)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_udefs$asterisk$), V769), V770), Datatypes), V771)(V772));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V771))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V771))
 : Case);});}), shen_tail_call((function(V753) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V753, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V754) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V754, shen_type_cons)) ? shen_tail_call((function(V755) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V755);})) ? shen_tail_call((function(V756) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V756, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V757) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V757))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V771), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V770), V771)(V772));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V756[2]), V771))
;});}), V756[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V754[2]), V771))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V754[1]), V771))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V753[2]), V771))
;});}), V753[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V769), V771))
)
 : Case);});}), shen_tail_call((function(Error) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_tail_call(shen_get_fn_js(shen_maxinfexceeded$question$))), V771), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Error), shen_tail_call(shen_get_fn_js(shen_errormaxinfs))), V771)(V772));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V771))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});
}
shen_t$asterisk$;

function shen_maxinfexceeded$question$() {return (shen_tail_call(shen_inferences, [shen_type_symbol, "shen_skip"]) > shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$maxinferences$asterisk$"]));}
shen_maxinfexceeded$question$;

function shen_errormaxinfs() {return (shen_simple_error("maximum inferences exceeded~%"));}
shen_errormaxinfs;

function shen_udefs$asterisk$(V773) {
  if (V773 == undefined) return shen_udefs$asterisk$;
  return (function lambda1694(V774) {return (V774 == undefined) ? lambda1694 : new Shen_tco_obj(function() {return (function lambda1693(V775) {return (V775 == undefined) ? lambda1693 : new Shen_tco_obj(function() {return (function lambda1692(V776) {return (V776 == undefined) ? lambda1692 : new Shen_tco_obj(function() {return (function lambda1691(V777) {return (V777 == undefined) ? lambda1691 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V750) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V750, shen_type_cons)) ? ((function(Ds) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_udefs$asterisk$), V773), V774), Ds), V776)(V777)));});})(V750[2]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V775), V776)))
 : Case);});})(shen_tail_call((function(V749) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V749, shen_type_cons)) ? shen_tail_call((function(D) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_call, [shen_type_cons, D, [shen_type_cons, V773, [shen_type_cons, V774, []]]]), V776), V777));});}), V749[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V775), V776))
))
;});});});});});});});});
}
shen_udefs$asterisk$;

function shen_th$asterisk$(V778) {
  if (V778 == undefined) return shen_th$asterisk$;
  return (function lambda1698(V779) {return (V779 == undefined) ? lambda1698 : new Shen_tco_obj(function() {return (function lambda1697(V780) {return (V780 == undefined) ? lambda1697 : new Shen_tco_obj(function() {return (function lambda1696(V781) {return (V781 == undefined) ? lambda1696 : new Shen_tco_obj(function() {return (function lambda1695(V782) {return (V782 == undefined) ? lambda1695 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Datatypes) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Datatypes), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$datatypes$asterisk$"])), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_udefs$asterisk$), [shen_type_cons, V778, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, V779, []]]]), V780), Datatypes), V781)(V782));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : Case);});}), shen_tail_call((function(V743) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V743, shen_type_cons)) ? shen_tail_call((function(V744) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_synonyms_help"], V744);})) ? shen_tail_call((function(V745) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V745);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V782)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V745)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V745), [shen_type_symbol, "symbol"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V745), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V782)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V743[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V740) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V740, shen_type_cons)) ? shen_tail_call((function(V741) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_process_datatype"], V741);})) ? shen_tail_call((function(V742) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V742);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V782)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V742)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V742), [shen_type_symbol, "symbol"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V742), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V782)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V740[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V737) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V737, shen_type_cons)) ? shen_tail_call((function(V738) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V738);})) ? shen_tail_call((function(V739) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V739, shen_type_cons)) ? shen_tail_call((function(F) {return new Shen_tco_obj(function() {return shen_tail_call((function(X) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_def), [shen_type_cons, [shen_type_symbol, "define"], [shen_type_cons, F, X]]), V779), V780), V781)(V782));});})));});}), V739[2])
;});}), V739[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V737[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V737[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(NewHyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_hyps), V780), NewHyp), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), V778), V779), NewHyp), V781)(V782));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
 : Case);});}), shen_tail_call((function(V733) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V733, shen_type_cons)) ? shen_tail_call((function(V734) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail"], V734);})) ? shen_tail_call((function(V735) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V735))) ? shen_tail_call((function(V736) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V736);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V782)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V736)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V736), [shen_type_symbol, "symbol"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V736), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V782)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V733[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V733[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V728) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V728, shen_type_cons)) ? shen_tail_call((function(V729) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "set"], V729);})) ? shen_tail_call((function(V730) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V730, shen_type_cons)) ? shen_tail_call((function(Var) {return new Shen_tco_obj(function() {return shen_tail_call((function(V731) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V731, shen_type_cons)) ? shen_tail_call((function(Val) {return new Shen_tco_obj(function() {return shen_tail_call((function(V732) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V732))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), [shen_type_cons, [shen_type_symbol, "value"], [shen_type_cons, Var, []]]), V779), V780), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Val), V779), V780), V781)(V782));});})));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V731[2]), V781))
;});}), V731[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V730[2]), V781))
;});}), V730[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V728[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V728[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V723) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V723, shen_type_cons)) ? shen_tail_call((function(V724) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], V724);})) ? shen_tail_call((function(V725) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V725, shen_type_cons)) ? shen_tail_call((function(P) {return new Shen_tco_obj(function() {return shen_tail_call((function(V726) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V726, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V727) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V727))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), P), [shen_type_symbol, "boolean"]), V780), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), V779), [shen_type_cons, [shen_type_cons, P, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "verified"], []]]], V780]), V781)(V782));});})));});})));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V726[2]), V781))
;});}), V726[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V725[2]), V781))
;});}), V725[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V723[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V723[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V717) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V717, shen_type_cons)) ? shen_tail_call((function(V718) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "input$plus$"], V718);})) ? shen_tail_call((function(V719) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V719, shen_type_cons)) ? shen_tail_call((function(V720) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V720);})) ? shen_tail_call((function(V721) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V721, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V722) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V722))) ? shen_tail_call((function(C) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, C), shen_tail_call(shen_get_fn_js(shen_normalise_type), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify, V779), C), V781)(V782));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V721[2]), V781))
;});}), V721[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V719[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V719[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V717[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V717[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V712) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V712, shen_type_cons)) ? shen_tail_call((function(V713) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "type"], V713);})) ? shen_tail_call((function(V714) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V714, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V715) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V715, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V716) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V716))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify, A), V779), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781)(V782));});})));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V715[2]), V781))
;});}), V715[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V714[2]), V781))
;});}), V714[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V712[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V712[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V699) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V699, shen_type_cons)) ? shen_tail_call((function(V700) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "open"], V700);})) ? shen_tail_call((function(V701) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V701, shen_type_cons)) ? shen_tail_call((function(V702) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "file"], V702);})) ? shen_tail_call((function(V703) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V703, shen_type_cons)) ? shen_tail_call((function(FileName) {return new Shen_tco_obj(function() {return shen_tail_call((function(V704) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V704, shen_type_cons)) ? shen_tail_call((function(Direction634) {return new Shen_tco_obj(function() {return shen_tail_call((function(V705) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V705))) ? shen_tail_call((function(V706) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V706, shen_type_cons)) ? shen_tail_call((function(V707) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "stream"], V707);})) ? shen_tail_call((function(V708) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V708, shen_type_cons)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return shen_tail_call((function(V709) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V709))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction634), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V780), V781)(V782));});})));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V709)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V709), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V709), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction634), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V780), V781)(V782));});})));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V708[2]), V781))
;});}), V708[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V708)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V708), [shen_type_cons, Direction, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V708), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction634), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V780), V781)(V782));});})));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V706[2]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V707)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V707), [shen_type_symbol, "stream"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V707), V781),
  Result);});}), shen_tail_call((function(V710) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V710, shen_type_cons)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return shen_tail_call((function(V711) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V711))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction634), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V780), V781)(V782));});})));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V711)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V711), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V711), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction634), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V780), V781)(V782));});})));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V710[2]), V781))
;});}), V710[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V710)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V710), [shen_type_cons, Direction, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V710), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction634), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V780), V781)(V782));});})));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V706[2]), V781))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V706[1]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V706)) ? shen_tail_call((function(Direction) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V706), [shen_type_cons, [shen_type_symbol, "stream"], [shen_type_cons, Direction, []]]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V706), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Direction), Direction634), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), FileName), [shen_type_symbol, "string"]), V780), V781)(V782));});})));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V704[2]), V781))
;});}), V704[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V703[2]), V781))
;});}), V703[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V701[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V701[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V699[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V699[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V693) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V693, shen_type_cons)) ? shen_tail_call((function(V694) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "let"], V694);})) ? shen_tail_call((function(V695) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V695, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V696) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V696, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V697) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V697, shen_type_cons)) ? shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(V698) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V698))) ? shen_tail_call((function(W) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, W), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Z), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), W), V779), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, B, []]]], V780]), V781)(V782));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V697[2]), V781))
;});}), V697[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V696[2]), V781))
;});}), V696[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V695[2]), V781))
;});}), V695[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V693[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V693[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V681) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V681, shen_type_cons)) ? shen_tail_call((function(V682) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "lambda"], V682);})) ? shen_tail_call((function(V683) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V683, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V684) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V684, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V685) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V685))) ? shen_tail_call((function(V686) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V686, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V687) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V687, shen_type_cons)) ? shen_tail_call((function(V688) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V688);})) ? shen_tail_call((function(V689) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V689, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V690) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V690))) ? shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V690)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V690), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V690), V781),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V689[2]), V781))
;});}), V689[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V689)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V689), [shen_type_cons, B, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V689), V781),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V687[2]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V688)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V688), [shen_type_symbol, "__$gt$"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V688), V781),
  Result);});}), shen_tail_call((function(V691) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V691, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V692) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V692))) ? shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V692)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V692), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V692), V781),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V691[2]), V781))
;});}), V691[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V691)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V691), [shen_type_cons, B, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V691), V781),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V687[2]), V781))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V687[1]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V687)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V687), [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, B, []]]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V687), V781),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V686[2]), V781))
;});}), V686[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V686)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V686), [shen_type_cons, A, [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, B, []]]]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V686), V781),
  Result);});}), shen_tail_call((function(Z) {return new Shen_tco_obj(function() {return shen_tail_call((function(X$amp$$amp$) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, X$amp$$amp$), shen_tail_call(shen_get_fn_js(shen_placeholder))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Z), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ebr), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X$amp$$amp$), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V781)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Z), B), [shen_type_cons, [shen_type_cons, X$amp$$amp$, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], V780]), V781)(V782));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V684[2]), V781))
;});}), V684[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V683[2]), V781))
;});}), V683[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V681[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V681[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V675) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V675, shen_type_cons)) ? shen_tail_call((function(V676) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V676);})) ? shen_tail_call((function(V677) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V677, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V678) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V678, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V679) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V679))) ? shen_tail_call((function(V680) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string"], V680);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), [shen_type_symbol, "string"]), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_symbol, "string"]), V780), V781)(V782));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V680)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V680), [shen_type_symbol, "string"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V680), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), [shen_type_symbol, "string"]), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_symbol, "string"]), V780), V781)(V782));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V678[2]), V781))
;});}), V678[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V677[2]), V781))
;});}), V677[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V675[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V675[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V664) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V664, shen_type_cons)) ? shen_tail_call((function(V665) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], V665);})) ? shen_tail_call((function(V666) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V666, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V667) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V667, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V668) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V668))) ? shen_tail_call((function(V669) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V669, shen_type_cons)) ? shen_tail_call((function(V670) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector"], V670);})) ? shen_tail_call((function(V671) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V671, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V672) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V672))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V672)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V672), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V672), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V671[2]), V781))
;});}), V671[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V671)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V671), [shen_type_cons, A, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V671), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V669[2]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V670)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V670), [shen_type_symbol, "vector"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V670), V781),
  Result);});}), shen_tail_call((function(V673) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V673, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V674) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V674))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V674)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V674), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V674), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V673[2]), V781))
;});}), V673[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V673)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V673), [shen_type_cons, A, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V673), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V669[2]), V781))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V669[1]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V669)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V669), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V669), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V667[2]), V781))
;});}), V667[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V666[2]), V781))
;});}), V666[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V664[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V664[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V652) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V652, shen_type_cons)) ? shen_tail_call((function(V653) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V653);})) ? shen_tail_call((function(V654) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V654, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V655) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V655, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V656) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V656))) ? shen_tail_call((function(V657) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V657, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V658) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V658, shen_type_cons)) ? shen_tail_call((function(V659) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V659);})) ? shen_tail_call((function(V660) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V660, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V661) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V661))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V661)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V661), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V661), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V660[2]), V781))
;});}), V660[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V660)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V660), [shen_type_cons, B, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V660), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V658[2]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V659)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V659), [shen_type_symbol, "$asterisk$"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V659), V781),
  Result);});}), shen_tail_call((function(V662) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V662, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V663) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V663))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V663)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V663), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V663), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V662[2]), V781))
;});}), V662[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V662)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V662), [shen_type_cons, B, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V662), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V658[2]), V781))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V658[1]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V658)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V658), [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V658), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V657[2]), V781))
;});}), V657[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V657)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V657), [shen_type_cons, A, [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V657), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), B), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V655[2]), V781))
;});}), V655[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V654[2]), V781))
;});}), V654[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V652[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V652[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V641) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V641, shen_type_cons)) ? shen_tail_call((function(V642) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V642);})) ? shen_tail_call((function(V643) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V643, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V644) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V644, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V645) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V645))) ? shen_tail_call((function(V646) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V646, shen_type_cons)) ? shen_tail_call((function(V647) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V647);})) ? shen_tail_call((function(V648) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V648, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V649) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V649))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V649)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V649), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V649), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V648[2]), V781))
;});}), V648[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V648)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V648), [shen_type_cons, A, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V648), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V646[2]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V647)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V647), [shen_type_symbol, "list"]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V647), V781),
  Result);});}), shen_tail_call((function(V650) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V650, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V651) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V651))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V651)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V651), []), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V651), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V650[2]), V781))
;});}), V650[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V650)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V650), [shen_type_cons, A, []]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V650), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V646[2]), V781))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V646[1]), V781))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V646)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V646), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V781),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V646), V781),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), A), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Y), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V780), V781)(V782));});}))))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V779), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V644[2]), V781))
;});}), V644[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V643[2]), V781))
;});}), V643[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V641[2]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V641[1]), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), shen_tail_call((function(V638) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V638, shen_type_cons)) ? shen_tail_call((function(F) {return new Shen_tco_obj(function() {return shen_tail_call((function(V639) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V639, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V640) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V640))) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), F), [shen_type_cons, B, [shen_type_cons, [shen_type_symbol, "__$gt$"], [shen_type_cons, V779, []]]]), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), X), B), V780), V781)(V782));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V639[2]), V781))
;});}), V639[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V638[2]), V781))
;});}), V638[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))
)
 : Case);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_by$_hypothesis), V778), V779), V780), V781), V782)))
 : Case);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_base), V778), V779), V781), V782)))
 : Case);});}), shen_tail_call((function(F) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_tail_call(shen_get_fn_js(shen_typedf$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, F), shen_tail_call(shen_get_fn_js(shen_sigf), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V778), V781))), V781)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_call, [shen_type_cons, F, [shen_type_cons, V779, []]]), V781)(V782));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V781))
)
 : Case);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_show), [shen_type_cons, V778, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, V779, []]]]), V780), V781), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, false), V781)(V782));});}))))
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});
}
shen_th$asterisk$;

function shen_t$asterisk$_hyps(V783) {
  if (V783 == undefined) return shen_t$asterisk$_hyps;
  return (function lambda1701(V784) {return (V784 == undefined) ? lambda1701 : new Shen_tco_obj(function() {return (function lambda1700(V785) {return (V785 == undefined) ? lambda1700 : new Shen_tco_obj(function() {return (function lambda1699(V786) {return (V786 == undefined) ? lambda1699 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V633) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V633, shen_type_cons)) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Hyp) {return new Shen_tco_obj(function() {return ((function(NewHyps) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), NewHyps), V785)]), V785)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_hyps), Hyp), NewHyps), V785)(V786));});}))));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V785)))
;});})(V633[2]))
;});})(V633[1]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V783), V785)))
 : Case);});})(shen_tail_call((function(V620) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V620, shen_type_cons)) ? shen_tail_call((function(V621) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V621, shen_type_cons)) ? shen_tail_call((function(V622) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V622, shen_type_cons)) ? shen_tail_call((function(V623) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$s"], V623);})) ? shen_tail_call((function(V624) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V624, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V625) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V625, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V626) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V626))) ? shen_tail_call((function(V627) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V627, shen_type_cons)) ? shen_tail_call((function(V628) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V628);})) ? shen_tail_call((function(V629) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V629, shen_type_cons)) ? shen_tail_call((function(V630) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string"], V630);})) ? shen_tail_call((function(V631) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V631))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V620[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V631)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V631), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V631), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V620[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V629[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V630)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V630), [shen_type_symbol, "string"]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V630), V785),
  Result);});}), shen_tail_call((function(V632) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V632))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V620[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V632)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V632), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V632), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_symbol, "string"], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V620[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V629[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V629[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V627[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V627[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V621[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V625[2]), V785))
;});}), V625[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V624[2]), V785))
;});}), V624[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V622[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V622[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V621[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V620[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V783), V785))
))
 : Case);});})(shen_tail_call((function(V597) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V597, shen_type_cons)) ? shen_tail_call((function(V598) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V598, shen_type_cons)) ? shen_tail_call((function(V599) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V599, shen_type_cons)) ? shen_tail_call((function(V600) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$v"], V600);})) ? shen_tail_call((function(V601) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V601, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V602) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V602, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V603) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V603))) ? shen_tail_call((function(V604) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V604, shen_type_cons)) ? shen_tail_call((function(V605) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V605);})) ? shen_tail_call((function(V606) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V606, shen_type_cons)) ? shen_tail_call((function(V607) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V607, shen_type_cons)) ? shen_tail_call((function(V608) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "vector"], V608);})) ? shen_tail_call((function(V609) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V609, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V610) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V610))) ? shen_tail_call((function(V611) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V611))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V611)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V611), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V611), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V610)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V610), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V610), V785),
  Result);});}), shen_tail_call((function(V612) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V612))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V612)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V612), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V612), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V609[2]), V785))
;});}), V609[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V609)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V609), [shen_type_cons, A, []]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V609), V785),
  Result);});}), shen_tail_call((function(V613) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V613))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V613)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V613), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V613), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V607[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V608)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V608), [shen_type_symbol, "vector"]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V608), V785),
  Result);});}), shen_tail_call((function(V614) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V614, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V615) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V615))) ? shen_tail_call((function(V616) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V616))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V616)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V616), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V616), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V615)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V615), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V615), V785),
  Result);});}), shen_tail_call((function(V617) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V617))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V617)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V617), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V617), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V614[2]), V785))
;});}), V614[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V614)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V614), [shen_type_cons, A, []]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V614), V785),
  Result);});}), shen_tail_call((function(V618) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V618))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V618)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V618), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V618), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V607[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V607[1]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V607)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V607), [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, A, []]]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V607), V785),
  Result);});}), shen_tail_call((function(V619) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V619))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V619)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V619), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V619), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "vector"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V597[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V606[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V604[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V604[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V598[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V602[2]), V785))
;});}), V602[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V601[2]), V785))
;});}), V601[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V599[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V599[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V598[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V597[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V783), V785))
))
 : Case);});})(shen_tail_call((function(V572) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V572, shen_type_cons)) ? shen_tail_call((function(V573) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V573, shen_type_cons)) ? shen_tail_call((function(V574) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V574, shen_type_cons)) ? shen_tail_call((function(V575) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$at$p"], V575);})) ? shen_tail_call((function(V576) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V576, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V577) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V577, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V578) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V578))) ? shen_tail_call((function(V579) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V579, shen_type_cons)) ? shen_tail_call((function(V580) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V580);})) ? shen_tail_call((function(V581) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V581, shen_type_cons)) ? shen_tail_call((function(V582) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V582, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V583) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V583, shen_type_cons)) ? shen_tail_call((function(V584) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$asterisk$"], V584);})) ? shen_tail_call((function(V585) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V585, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V586) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V586))) ? shen_tail_call((function(V587) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V587))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V587)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V587), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V587), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V586)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V586), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V586), V785),
  Result);});}), shen_tail_call((function(V588) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V588))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V588)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V588), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V588), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V585[2]), V785))
;});}), V585[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V585)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V585), [shen_type_cons, B, []]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V585), V785),
  Result);});}), shen_tail_call((function(V589) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V589))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V589)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V589), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V589), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V583[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V584)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V584), [shen_type_symbol, "$asterisk$"]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V584), V785),
  Result);});}), shen_tail_call((function(V590) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V590, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V591) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V591))) ? shen_tail_call((function(V592) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V592))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V592)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V592), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V592), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V591)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V591), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V591), V785),
  Result);});}), shen_tail_call((function(V593) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V593))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V593)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V593), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V593), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V590[2]), V785))
;});}), V590[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V590)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V590), [shen_type_cons, B, []]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V590), V785),
  Result);});}), shen_tail_call((function(V594) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V594))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V594)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V594), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V594), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V583[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V583[1]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V583)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V583), [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V583), V785),
  Result);});}), shen_tail_call((function(V595) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V595))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V595)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V595), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V595), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V582[2]), V785))
;});}), V582[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V582)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V582), [shen_type_cons, A, [shen_type_cons, [shen_type_symbol, "$asterisk$"], [shen_type_cons, B, []]]]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V582), V785),
  Result);});}), shen_tail_call((function(V596) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V596))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V596)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V596), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V596), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), B), V785), []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V572[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V581[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V579[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V579[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V573[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V577[2]), V785))
;});}), V577[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V576[2]), V785))
;});}), V576[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V574[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V574[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V573[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V572[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V783), V785))
))
 : Case);});})(shen_tail_call((function(V549) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V549, shen_type_cons)) ? shen_tail_call((function(V550) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V550, shen_type_cons)) ? shen_tail_call((function(V551) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V551, shen_type_cons)) ? shen_tail_call((function(V552) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "cons"], V552);})) ? shen_tail_call((function(V553) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V553, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(V554) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V554, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V555) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V555))) ? shen_tail_call((function(V556) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V556, shen_type_cons)) ? shen_tail_call((function(V557) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V557);})) ? shen_tail_call((function(V558) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V558, shen_type_cons)) ? shen_tail_call((function(V559) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V559, shen_type_cons)) ? shen_tail_call((function(V560) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V560);})) ? shen_tail_call((function(V561) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V561, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V562) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V562))) ? shen_tail_call((function(V563) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V563))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V563)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V563), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V563), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V562)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V562), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V562), V785),
  Result);});}), shen_tail_call((function(V564) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V564))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V564)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V564), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V564), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V561[2]), V785))
;});}), V561[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V561)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V561), [shen_type_cons, A, []]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V561), V785),
  Result);});}), shen_tail_call((function(V565) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V565))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V565)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V565), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V565), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V559[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V560)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V560), [shen_type_symbol, "list"]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V560), V785),
  Result);});}), shen_tail_call((function(V566) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V566, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V567) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V567))) ? shen_tail_call((function(V568) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V568))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V568)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V568), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V568), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[2]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V567)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V567), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V567), V785),
  Result);});}), shen_tail_call((function(V569) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V569))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V569)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V569), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V569), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V566[2]), V785))
;});}), V566[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V566)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V566), [shen_type_cons, A, []]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V566), V785),
  Result);});}), shen_tail_call((function(V570) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V570))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V570)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V570), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V570), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V559[2]), V785))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V559[1]), V785))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V559)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V559), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V559), V785),
  Result);});}), shen_tail_call((function(V571) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V571))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V571)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V571), []), V785),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V571), V785),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V784), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]]], [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Y), V785), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V785), []]], []]]], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Hyp), V785)]]), V785), V786));});}), V549[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[2]), V785))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V785))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V558[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V556[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V556[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V550[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V554[2]), V785))
;});}), V554[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V553[2]), V785))
;});}), V553[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V551[2]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V551[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V550[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V549[1]), V785))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V783), V785))
))
;});});});});});});
}
shen_t$asterisk$_hyps;

function shen_show(V799) {
  if (V799 == undefined) return shen_show;
  return (function lambda1704(V800) {return (V800 == undefined) ? lambda1704 : new Shen_tco_obj(function() {return (function lambda1703(V801) {return (V801 == undefined) ? lambda1703 : new Shen_tco_obj(function() {return (function lambda1702(V802) {return (V802 == undefined) ? lambda1702 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$spy$asterisk$"])) ? (shen_tail_call(shen_get_fn_js(shen_line)),
  (shen_tail_call(shen_get_fn_js(shen_show_p), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V799), V801)),
  (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_show_assumptions), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V800), V801)), 1),
  (shen_tail_call(shen_tail_call(shen_intoutput, "~%> "), []),
  (shen_tail_call(shen_get_fn_js(shen_pause_for_user), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$language$asterisk$"])),
  (V802())))))))) : (V802()));});});});});});});
}
shen_show;

function shen_line() {return ((function(Infs) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_intoutput, "____________________________________________________________ ~A inference~A ~%?- ")([shen_tuple, Infs, [shen_tuple, ((shen_tail_call(function() {return shen_equal$question$_js(1, Infs);})) ? "" : "s"), []]]));});})(shen_tail_call(shen_inferences, [shen_type_symbol, "$_"])))
;}
shen_line;

function shen_show_p(V803) {
  if (V803 == undefined) return shen_show_p;
  return (((shen_is_type_js(V803, shen_type_cons) && (shen_is_type_js(V803[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V803[2][1]);}) && (shen_is_type_js(V803[2][2], shen_type_cons) && (shen_empty$question$_js(V803[2][2][2]))))))) ? (shen_tail_call(shen_intoutput, "~R : ~R")([shen_tuple, V803[1], [shen_tuple, V803[2][2][1], []]])) : (shen_tail_call(shen_intoutput, "~R")([shen_tuple, V803, []])));
}
shen_show_p;

function shen_show_assumptions(V806) {
  if (V806 == undefined) return shen_show_assumptions;
  return (function lambda1705(V807) {return (V807 == undefined) ? lambda1705 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V806))) ? [shen_type_symbol, "shen_skip"] : ((shen_is_type_js(V806, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_intoutput, "~A. "), [shen_tuple, V807, []]),
  (shen_tail_call(shen_get_fn_js(shen_show_p), V806[1]),
  (shen_tail_call(shen_nl, 1),
  (shen_tail_call(shen_get_fn_js(shen_show_assumptions), V806[2])((V807 + 1)))))) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "shen_show_assumptions"]))));});});
}
shen_show_assumptions;

function shen_pause_for_user(V812) {
  if (V812 == undefined) return shen_pause_for_user;
  return ((shen_tail_call(function() {return shen_equal$question$_js("Common Lisp", V812);})) ? ((function(I) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(I, "a");})) ? (shen_tail_call(shen_interror, "input aborted~%")([])) : (shen_nl(1)));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_FORMAT), []), "~C"), shen_tail_call(shen_get_fn_js(shen_READ_CHAR)))))
 : ((function(I) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(I, "a");})) ? (shen_tail_call(shen_interror, "input aborted~%")([])) : (shen_nl(1)));});})(shen_tail_call(shen_get_fn_js(shen_read_char))))
);
}
shen_pause_for_user;

function shen_read_char() {return (shen_tail_call(shen_get_fn_js(shen_read_char_h), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(0));}
shen_read_char;

function shen_read_char_h(V815) {
  if (V815 == undefined) return shen_read_char_h;
  return (function lambda1706(V816) {return (V816 == undefined) ? lambda1706 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(-1, V815);}) && shen_tail_call(function() {return shen_equal$question$_js(0, V816);}))) ? (shen_tail_call(shen_get_fn_js(shen_read_char_h), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(1)) : ((shen_tail_call(function() {return shen_equal$question$_js(0, V816);})) ? (shen_tail_call(shen_get_fn_js(shen_read_char_h), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(0)) : (((shen_tail_call(function() {return shen_equal$question$_js(-1, V815);}) && shen_tail_call(function() {return shen_equal$question$_js(1, V816);}))) ? (shen_tail_call(shen_get_fn_js(shen_read_char_h), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(1)) : ((shen_tail_call(function() {return shen_equal$question$_js(1, V816);})) ? (shen_get_fn_js(shen_byte_$gt$string)(V815)) : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "shen_read_char_h"]))))));});});
}
shen_read_char_h;

function shen_typedf$question$(V817) {
  if (V817 == undefined) return shen_typedf$question$;
  return (shen_tail_call(shen_element$question$, V817)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$signedfuncs$asterisk$"])));
}
shen_typedf$question$;

function shen_sigf(V818) {
  if (V818 == undefined) return shen_sigf;
  return (shen_tail_call(shen_concat, [shen_type_symbol, "shen_type_signature_of_"])(V818));
}
shen_sigf;

function shen_placeholder() {return (shen_gensym([shen_type_symbol, "$amp$$amp$"]));}
shen_placeholder;

function shen_base(V819) {
  if (V819 == undefined) return shen_base;
  return (function lambda1709(V820) {return (V820 == undefined) ? lambda1709 : new Shen_tco_obj(function() {return (function lambda1708(V821) {return (V821 == undefined) ? lambda1708 : new Shen_tco_obj(function() {return (function lambda1707(V822) {return (V822 == undefined) ? lambda1707 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V540) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V540))) ? ((function(V541) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V541, shen_type_cons)) ? ((function(V542) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "list"], V542);})) ? ((function(V543) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V543, shen_type_cons)) ? ((function(A) {return new Shen_tco_obj(function() {return ((function(V544) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V544))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (V822())) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V544)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V544), []), V821),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V544), V821),
  Result);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V822))))
) : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V543[2]), V821)))
;});})(V543[1]))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V543)) ? ((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V543), [shen_type_cons, A, []]), V821),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V543), V821),
  Result);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V822))))
);});})(shen_tail_call(shen_get_fn_js(shen_newpv), V821)))
 : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V541[2]), V821)))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V542)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V542), [shen_type_symbol, "list"]), V821),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V542), V821),
  Result);});})(shen_tail_call((function(V545) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V545, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V546) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V546))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V822)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V546)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V546), []), V821),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V546), V821),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V822)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V545[2]), V821))
;});}), V545[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V545)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V545), [shen_type_cons, A, []]), V821),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V545), V821),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V822)))
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V821))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V541[2]), V821))
))
) : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V541[1]), V821)))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V541)) ? ((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V541), [shen_type_cons, [shen_type_symbol, "list"], [shen_type_cons, A, []]]), V821),
  ((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V541), V821),
  Result);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V822))))
);});})(shen_tail_call(shen_get_fn_js(shen_newpv), V821)))
 : false));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V820), V821)))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821)))
 : Case);});})(shen_tail_call((function(V539) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "symbol"], V539);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_is_type_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821), shen_type_symbol)), V821), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, (!shen_tail_call(shen_get_fn_js(shen_placeholder$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821)))), V821)(V822));});}))) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V539)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V539), [shen_type_symbol, "symbol"]), V821),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V539), V821),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_is_type_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821), shen_type_symbol)), V821), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, (!shen_tail_call(shen_get_fn_js(shen_placeholder$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821)))), V821)(V822));});}))))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V820), V821))
))
 : Case);});})(shen_tail_call((function(V538) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "string"], V538);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821)) == 'string')), V821), V822)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V538)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V538), [shen_type_symbol, "string"]), V821),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V538), V821),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821)) == 'string')), V821), V822)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V820), V821))
))
 : Case);});})(shen_tail_call((function(V537) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "boolean"], V537);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_boolean$question$_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821))), V821), V822)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V537)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V537), [shen_type_symbol, "boolean"]), V821),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V537), V821),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_boolean$question$_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821))), V821), V822)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V820), V821))
))
 : Case);});})(shen_tail_call((function(V536) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "number"], V536);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821)) == 'number')), V821), V822)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V536)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V536), [shen_type_symbol, "number"]), V821),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V536), V821),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, (typeof(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V819), V821)) == 'number')), V821), V822)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V820), V821))
))
;});});});});});});
}
shen_base;

function shen_placeholder$question$(V823) {
  if (V823 == undefined) return shen_placeholder$question$;
  return (shen_is_type_js(V823, shen_type_symbol) && shen_tail_call(shen_get_fn_js(shen_placeholder_help$question$), shen_tail_call(shen_str, V823)));
}
shen_placeholder$question$;

function shen_placeholder_help$question$(V830) {
  if (V830 == undefined) return shen_placeholder_help$question$;
  return (((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V830) && (shen_tail_call(function() {return shen_equal$question$_js("&", V830[0]);}) && (shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), shen_tail_call(shen_tlstr, V830)) && shen_tail_call(function() {return shen_equal$question$_js("&", shen_tail_call(shen_tlstr, V830)[0]);}))))) ? true : false);
}
shen_placeholder_help$question$;

function shen_by$_hypothesis(V831) {
  if (V831 == undefined) return shen_by$_hypothesis;
  return (function lambda1713(V832) {return (V832 == undefined) ? lambda1713 : new Shen_tco_obj(function() {return (function lambda1712(V833) {return (V833 == undefined) ? lambda1712 : new Shen_tco_obj(function() {return (function lambda1711(V834) {return (V834 == undefined) ? lambda1711 : new Shen_tco_obj(function() {return (function lambda1710(V835) {return (V835 == undefined) ? lambda1710 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V533) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V533, shen_type_cons)) ? ((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_by$_hypothesis), V831), V832), Hyp), V834)(V835)));});})(V533[2]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V833), V834)))
 : Case);});})(shen_tail_call((function(V527) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V527, shen_type_cons)) ? shen_tail_call((function(V528) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V528, shen_type_cons)) ? shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(V529) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V529, shen_type_cons)) ? shen_tail_call((function(V530) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V530);})) ? shen_tail_call((function(V531) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V531, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V532) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V532))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_identical, V831), Y), V834), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V832), B), V834)(V835));});}))) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V531[2]), V834))
;});}), V531[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V529[2]), V834))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V529[1]), V834))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V528[2]), V834))
;});}), V528[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V527[1]), V834))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V833), V834))
))
;});});});});});});});});
}
shen_by$_hypothesis;

function shen_t$asterisk$_def(V836) {
  if (V836 == undefined) return shen_t$asterisk$_def;
  return (function lambda1718(V837) {return (V837 == undefined) ? lambda1718 : new Shen_tco_obj(function() {return (function lambda1717(V838) {return (V838 == undefined) ? lambda1717 : new Shen_tco_obj(function() {return (function lambda1716(V839) {return (V839 == undefined) ? lambda1716 : new Shen_tco_obj(function() {return (function lambda1715(V840) {return (V840 == undefined) ? lambda1715 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(V521) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V521, shen_type_cons)) ? shen_tail_call((function(V522) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "define"], V522);})) ? shen_tail_call((function(V523) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V523, shen_type_cons)) ? shen_tail_call((function(F) {return new Shen_tco_obj(function() {return shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(Error) {return new Shen_tco_obj(function() {return shen_tail_call((function(Sig$plus$Rules) {return new Shen_tco_obj(function() {return shen_tail_call((function(Vars) {return new Shen_tco_obj(function() {return shen_tail_call((function(Rules) {return new Shen_tco_obj(function() {return shen_tail_call((function(Sig$amp$$amp$) {return new Shen_tco_obj(function() {return shen_tail_call((function(Declare) {return new Shen_tco_obj(function() {return shen_tail_call((function(Sig) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Sig$plus$Rules), shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, (function lambda1714(X) {return (X == undefined) ? lambda1714 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$sig$plus$rules$gt$)(X));});})), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V839)), [])), V839), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Error), ((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig$plus$Rules), V839), shen_fail_obj);})) ? shen_tail_call(shen_get_fn_js(shen_errordef), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), F), V839)) : [shen_type_symbol, "shen_skip"])), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Sig), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig$plus$Rules), V839)[1]), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Rules), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig$plus$Rules), V839)[2]), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Vars), shen_tail_call(shen_get_fn_js(shen_extract$_vars), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig), V839))), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Sig$amp$$amp$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig), V839)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Vars), V839))), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_rules), Rules), Sig$amp$$amp$), 1), F), [shen_type_cons, [shen_type_cons, F, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, Sig$amp$$amp$, []]]], V838]), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Declare), shen_tail_call(shen_tail_call(declare, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), F), V839)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Sig), V839))), V839)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V837), Sig), V839)(V840));});})));});})));});})));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V839))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V839))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V839))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V839))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V839))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V839))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V839))
;});}), V523[2])
;});}), V523[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V521[2]), V839))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V521[1]), V839))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V836), V839))
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});
}
shen_t$asterisk$_def;

function shen_$lt$sig$plus$rules$gt$(V845) {
  if (V845 == undefined) return shen_$lt$sig$plus$rules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$signature$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$signature$gt$);}))) ? shen_tail_call((function(Parse$_$lt$trules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$trules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$signature$gt$), shen_tail_call(shen_snd, Parse$_$lt$trules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trules$gt$), Parse$_$lt$signature$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$signature$gt$), V845))
))
;
}
shen_$lt$sig$plus$rules$gt$;

function shen_placeholders(V850) {
  if (V850 == undefined) return shen_placeholders;
  return (function lambda1720(V851) {return (V851 == undefined) ? lambda1720 : new Shen_tco_obj(function() {return ((shen_is_type_js(V850, shen_type_cons)) ? (shen_tail_call(shen_map, (function lambda1719(Z) {return (Z == undefined) ? lambda1719 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_placeholders), Z)(V851));});}))(V850)) : ((shen_tail_call(shen_tail_call(shen_element$question$, V850), V851)) ? (shen_tail_call(shen_concat, [shen_type_symbol, "$amp$$amp$"])(V850)) : V850));});});
}
shen_placeholders;

function shen_$lt$trules$gt$(V856) {
  if (V856 == undefined) return shen_$lt$trules$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$trule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trule$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$trule$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$trule$gt$), []]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trule$gt$), V856))
))
 : Result);});})(shen_tail_call((function(Parse$_$lt$trule$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trule$gt$);}))) ? shen_tail_call((function(Parse$_$lt$trules$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$trules$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$trules$gt$)), [shen_type_cons, shen_tail_call(shen_snd, Parse$_$lt$trule$gt$), shen_tail_call(shen_snd, Parse$_$lt$trules$gt$)]) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trules$gt$), Parse$_$lt$trule$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$trule$gt$), V856))
))
;
}
shen_$lt$trules$gt$;

function shen_$lt$trule$gt$(V861) {
  if (V861 == undefined) return shen_$lt$trule$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$patterns$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$patterns$gt$);}))) ? shen_tail_call((function(Parse$_$lt$arrow$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$arrow$gt$);}))) ? shen_tail_call((function(Parse$_$lt$action$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$action$gt$);}))) ? shen_tail_call((function(Parse$_$lt$guard$question$$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$question$$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$question$$gt$)), shen_tail_call((function(Vars) {return new Shen_tco_obj(function() {return shen_tail_call((function(Patterns) {return new Shen_tco_obj(function() {return shen_tail_call((function(Action) {return new Shen_tco_obj(function() {return shen_tail_call((function(Guard) {return new Shen_tco_obj(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_form_rule), Patterns), shen_tail_call(shen_snd, Parse$_$lt$arrow$gt$)), Action), Guard);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_get_fn_js(shen_curry), shen_tail_call(shen_snd, Parse$_$lt$guard$question$$gt$))), Vars))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_get_fn_js(shen_curry), shen_tail_call(shen_snd, Parse$_$lt$action$gt$))), Vars))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_placeholders), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)), Vars))
;});}), shen_tail_call(shen_get_fn_js(shen_extract$_vars), shen_tail_call(shen_snd, Parse$_$lt$patterns$gt$)))
) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$question$$gt$), Parse$_$lt$action$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$action$gt$), Parse$_$lt$arrow$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$arrow$gt$), Parse$_$lt$patterns$gt$))
 : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$patterns$gt$), V861))
))
;
}
shen_$lt$trule$gt$;

function shen_form_rule(V862) {
  if (V862 == undefined) return shen_form_rule;
  return (function lambda1723(V863) {return (V863 == undefined) ? lambda1723 : new Shen_tco_obj(function() {return (function lambda1722(V864) {return (V864 == undefined) ? lambda1722 : new Shen_tco_obj(function() {return (function lambda1721(V865) {return (V865 == undefined) ? lambda1721 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_forward"], V863);})) ? [shen_type_cons, V862, [shen_type_cons, ((shen_tail_call(function() {return shen_equal$question$_js(V865, [shen_type_symbol, "shen_skip"]);})) ? V864 : [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, V865, [shen_type_cons, V864, []]]]), []]] : (((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_backward"], V863);}) && (shen_is_type_js(V864, shen_type_cons) && (shen_is_type_js(V864[1], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "fail_if"], V864[1][1]);}) && (shen_is_type_js(V864[1][2], shen_type_cons) && ((shen_empty$question$_js(V864[1][2][2])) && (shen_is_type_js(V864[2], shen_type_cons) && (shen_empty$question$_js(V864[2][2])))))))))) ? [shen_type_cons, V862, [shen_type_cons, ((shen_tail_call(function() {return shen_equal$question$_js(V865, [shen_type_symbol, "shen_skip"]);})) ? [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, V864[1][2][1], V864[2]], []]], V864[2]]] : [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, V865, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, V864[1][2][1], V864[2]], []]], []]], V864[2]]]), []]] : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_backward"], V863);})) ? [shen_type_cons, V862, [shen_type_cons, ((shen_tail_call(function() {return shen_equal$question$_js(V865, [shen_type_symbol, "shen_skip"]);})) ? [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$$eq$"], [shen_type_cons, V864, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]], []]], [shen_type_cons, V864, []]]] : [shen_type_cons, [shen_type_symbol, "where"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "and"], [shen_type_cons, V865, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "not"], [shen_type_cons, [shen_type_cons, [shen_type_cons, [shen_type_symbol, "$eq$$eq$"], [shen_type_cons, V864, []]], [shen_type_cons, [shen_type_cons, [shen_type_symbol, "fail"], []], []]], []]], []]], [shen_type_cons, V864, []]]]), []]] : (shen_get_fn_js(shen_f$_error)([shen_type_symbol, "shen_form_rule"])))));});});});});});});
}
shen_form_rule;

function shen_$lt$guard$question$$gt$(V870) {
  if (V870 == undefined) return shen_$lt$guard$question$$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})(shen_tail_call((function(Parse$_$lt$e$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$e$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$e$gt$)), [shen_type_symbol, "shen_skip"]) : shen_fail_obj);});}), shen_tail_call(shen_$lt$e$gt$, V870))
))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V870), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "where"], shen_tail_call(shen_fst, V870)[1]);}))) ? shen_tail_call((function(Parse$_$lt$guard$gt$) {return new Shen_tco_obj(function() {return (((!shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, Parse$_$lt$guard$gt$);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, Parse$_$lt$guard$gt$)), shen_tail_call(shen_snd, Parse$_$lt$guard$gt$)) : shen_fail_obj);});}), shen_tail_call(shen_get_fn_js(shen_$lt$guard$gt$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V870)[2]), shen_tail_call(shen_snd, V870))))
 : shen_fail_obj)))
;
}
shen_$lt$guard$question$$gt$;

function shen_$lt$arrow$gt$(V875) {
  if (V875 == undefined) return shen_$lt$arrow$gt$;
  return ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? ((function(Result) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Result, shen_fail_obj);})) ? shen_fail_obj : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V875), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$lt$_"], shen_tail_call(shen_fst, V875)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V875)[2]), shen_tail_call(shen_snd, V875)))), [shen_type_symbol, "shen_backward"]) : shen_fail_obj)))
 : Result);});})((((shen_is_type_js(shen_tail_call(shen_fst, V875), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_$gt$"], shen_tail_call(shen_fst, V875)[1]);}))) ? shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_reassemble), shen_tail_call(shen_fst, V875)[2]), shen_tail_call(shen_snd, V875)))), [shen_type_symbol, "shen_forward"]) : shen_fail_obj)))
;
}
shen_$lt$arrow$gt$;

function shen_errordef(V876) {
  if (V876 == undefined) return shen_errordef;
  return (shen_tail_call(shen_interror, "syntax error in ~A~%")([shen_tuple, V876, []]));
}
shen_errordef;

function shen_t$asterisk$_rules(V877) {
  if (V877 == undefined) return shen_t$asterisk$_rules;
  return (function lambda1729(V878) {return (V878 == undefined) ? lambda1729 : new Shen_tco_obj(function() {return (function lambda1728(V879) {return (V879 == undefined) ? lambda1728 : new Shen_tco_obj(function() {return (function lambda1727(V880) {return (V880 == undefined) ? lambda1727 : new Shen_tco_obj(function() {return (function lambda1726(V881) {return (V881 == undefined) ? lambda1726 : new Shen_tco_obj(function() {return (function lambda1725(V882) {return (V882 == undefined) ? lambda1725 : new Shen_tco_obj(function() {return (function lambda1724(V883) {return (V883 == undefined) ? lambda1724 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(V517) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V517, shen_type_cons)) ? shen_tail_call((function(Rule) {return new Shen_tco_obj(function() {return shen_tail_call((function(Rules) {return new Shen_tco_obj(function() {return shen_tail_call((function(M) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_rule), Rule), V878), V879), V880), V881), V882), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V882)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, M), (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V879), V882) + 1)), V882)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_rules), Rules), V878), M), V880), V881), V882)(V883));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V882))
;});}), V517[2])
;});}), V517[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V877), V882))
 : Case);});}), shen_tail_call((function(V516) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V516))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V883)) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V877), V882))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});});});});});
}
shen_t$asterisk$_rules;

function shen_t$asterisk$_rule(V884) {
  if (V884 == undefined) return shen_t$asterisk$_rule;
  return (function lambda1735(V885) {return (V885 == undefined) ? lambda1735 : new Shen_tco_obj(function() {return (function lambda1734(V886) {return (V886 == undefined) ? lambda1734 : new Shen_tco_obj(function() {return (function lambda1733(V887) {return (V887 == undefined) ? lambda1733 : new Shen_tco_obj(function() {return (function lambda1732(V888) {return (V888 == undefined) ? lambda1732 : new Shen_tco_obj(function() {return (function lambda1731(V889) {return (V889 == undefined) ? lambda1731 : new Shen_tco_obj(function() {return (function lambda1730(V890) {return (V890 == undefined) ? lambda1730 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(Error) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, Error), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_type_insecure_rule_error_message), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V886), V889)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V887), V889))), V889)(V890)));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V889)))
 : Case);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_ruleh), V884), V885), V888), V889), V890))))
;});});});});});});});});});});});});
}
shen_t$asterisk$_rule;

function shen_t$asterisk$_ruleh(V891) {
  if (V891 == undefined) return shen_t$asterisk$_ruleh;
  return (function lambda1739(V892) {return (V892 == undefined) ? lambda1739 : new Shen_tco_obj(function() {return (function lambda1738(V893) {return (V893 == undefined) ? lambda1738 : new Shen_tco_obj(function() {return (function lambda1737(V894) {return (V894 == undefined) ? lambda1737 : new Shen_tco_obj(function() {return (function lambda1736(V895) {return (V895 == undefined) ? lambda1736 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(V503) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V503, shen_type_cons)) ? shen_tail_call((function(Patterns) {return new Shen_tco_obj(function() {return shen_tail_call((function(V504) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V504, shen_type_cons)) ? shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return shen_tail_call((function(V505) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V505))) ? shen_tail_call((function(NewHyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(AllHyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), V892), NewHyp), B), V894), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V894)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_conc), NewHyp), V893), AllHyp), V894)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V894)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Result), B), AllHyp), V894)(V895));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V894))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V894))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V894))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V504[2]), V894))
;});}), V504[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V503[2]), V894))
;});}), V503[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V891), V894))
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});
}
shen_t$asterisk$_ruleh;

function shen_type_insecure_rule_error_message(V896) {
  if (V896 == undefined) return shen_type_insecure_rule_error_message;
  return (function lambda1740(V897) {return (V897 == undefined) ? lambda1740 : new Shen_tco_obj(function() {return (shen_tail_call(shen_interror, "type error in rule ~A of ~A~%")([shen_tuple, V896, [shen_tuple, V897, []]]));});});
}
shen_type_insecure_rule_error_message;

function shen_t$asterisk$_patterns(V898) {
  if (V898 == undefined) return shen_t$asterisk$_patterns;
  return (function lambda1745(V899) {return (V899 == undefined) ? lambda1745 : new Shen_tco_obj(function() {return (function lambda1744(V900) {return (V900 == undefined) ? lambda1744 : new Shen_tco_obj(function() {return (function lambda1743(V901) {return (V901 == undefined) ? lambda1743 : new Shen_tco_obj(function() {return (function lambda1742(V902) {return (V902 == undefined) ? lambda1742 : new Shen_tco_obj(function() {return (function lambda1741(V903) {return (V903 == undefined) ? lambda1741 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(V486) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V486, shen_type_cons)) ? shen_tail_call((function(Pattern478) {return new Shen_tco_obj(function() {return shen_tail_call((function(Patterns) {return new Shen_tco_obj(function() {return shen_tail_call((function(V487) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V487, shen_type_cons)) ? shen_tail_call((function(A479) {return new Shen_tco_obj(function() {return shen_tail_call((function(V488) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V488, shen_type_cons)) ? shen_tail_call((function(V489) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "__$gt$"], V489);})) ? shen_tail_call((function(V490) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V490, shen_type_cons)) ? shen_tail_call((function(B) {return new Shen_tco_obj(function() {return shen_tail_call((function(V491) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V491))) ? shen_tail_call((function(V492) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V492, shen_type_cons)) ? shen_tail_call((function(V493) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V493, shen_type_cons)) ? shen_tail_call((function(Pattern) {return new Shen_tco_obj(function() {return shen_tail_call((function(V494) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V494, shen_type_cons)) ? shen_tail_call((function(V495) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V495);})) ? shen_tail_call((function(V496) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V496, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V497) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V497))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V497)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V497), []), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V497), V902),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V496[2]), V902))
;});}), V496[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V496)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V496), [shen_type_cons, A, []]), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V496), V902),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V494[2]), V902))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V495)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V495), [shen_type_symbol, "$colon$"]), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V495), V902),
  Result);});}), shen_tail_call((function(V498) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V498, shen_type_cons)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(V499) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V499))) ? shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V499)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V499), []), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V499), V902),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V498[2]), V902))
;});}), V498[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V498)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V498), [shen_type_cons, A, []]), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V498), V902),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V494[2]), V902))
)
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V494[1]), V902))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V494)) ? shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V494), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V494), V902),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V493[2]), V902))
;});}), V493[1])
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V493)) ? shen_tail_call((function(Pattern) {return new Shen_tco_obj(function() {return shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V493), [shen_type_cons, Pattern, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]]), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V493), V902),
  Result);});}), shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), V492[2])
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V492[1]), V902))
 : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V492)) ? shen_tail_call((function(Pattern) {return new Shen_tco_obj(function() {return shen_tail_call((function(A) {return new Shen_tco_obj(function() {return shen_tail_call((function(Hyp) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V492), [shen_type_cons, [shen_type_cons, Pattern, [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, A, []]]], Hyp]), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V492), V902),
  Result);});}), shen_tail_call((function(Assume) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, A), A479), V902), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, Pattern), Pattern478), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Pattern), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_th$asterisk$), Pattern), A), Assume), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V902)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_patterns), Patterns), B), Hyp), V901), V902)(V903));});})));});})));});})));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
)
);});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V902))
 : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V900), V902))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V490[2]), V902))
;});}), V490[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V488[2]), V902))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V488[1]), V902))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V487[2]), V902))
;});}), V487[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V899), V902))
;});}), V486[2])
;});}), V486[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V898), V902))
 : Case);});}), shen_tail_call((function(V484) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V484))) ? shen_tail_call((function(V485) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V485))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V901), V899), V902), V903)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V485)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V485), []), V902),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V485), V902),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_unify$excl$, V901), V899), V902), V903)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V900), V902))
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V898), V902))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});});});});});
}
shen_t$asterisk$_patterns;

function shen_t$asterisk$_assume(V904) {
  if (V904 == undefined) return shen_t$asterisk$_assume;
  return (function lambda1748(V905) {return (V905 == undefined) ? lambda1748 : new Shen_tco_obj(function() {return (function lambda1747(V906) {return (V906 == undefined) ? lambda1747 : new Shen_tco_obj(function() {return (function lambda1746(V907) {return (V907 == undefined) ? lambda1746 : new Shen_tco_obj(function() {return ((function(Throwcontrol) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_cutpoint), Throwcontrol)(shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? shen_tail_call((function(V476) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V476))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V907)) : ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V476)) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_bindv), V476), []), V906),
  shen_tail_call((function(Result) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_unbindv), V476), V906),
  Result);});}), (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(V907)))
) : false));});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V905), V906))
 : Case);});}), shen_tail_call((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_fwhen, shen_tail_call(shen_get_fn_js(shen_placeholder$question$), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V904), V906))), V906), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V905), [shen_type_cons, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V904), V906), [shen_type_cons, [shen_type_symbol, "$colon$"], [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V906), []]]], []]), V906)(V907));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V906))
)
 : Case);});}), shen_tail_call((function(V475) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V475, shen_type_cons)) ? shen_tail_call((function(X) {return new Shen_tco_obj(function() {return shen_tail_call((function(Y) {return new Shen_tco_obj(function() {return shen_tail_call((function(A1) {return new Shen_tco_obj(function() {return shen_tail_call((function(A2) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_cut, Throwcontrol), V906), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), X), A1), V906)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_t$asterisk$_assume), Y), A2), V906)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V905), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A1), V906)), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A2), V906))), V906)(V907));});})));});})));});})));});}), shen_tail_call(shen_get_fn_js(shen_newpv), V906))
;});}), shen_tail_call(shen_get_fn_js(shen_newpv), V906))
;});}), V475[2])
;});}), V475[1])
 : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V904), V906))
)
));});})(shen_tail_call(shen_get_fn_js(shen_catchpoint))))
;});});});});});});
}
shen_t$asterisk$_assume;

function shen_conc(V908) {
  if (V908 == undefined) return shen_conc;
  return (function lambda1752(V909) {return (V909 == undefined) ? lambda1752 : new Shen_tco_obj(function() {return (function lambda1751(V910) {return (V910 == undefined) ? lambda1751 : new Shen_tco_obj(function() {return (function lambda1750(V911) {return (V911 == undefined) ? lambda1750 : new Shen_tco_obj(function() {return (function lambda1749(V912) {return (V912 == undefined) ? lambda1749 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? ((function(V472) {return new Shen_tco_obj(function() {return ((shen_is_type_js(V472, shen_type_cons)) ? ((function(X) {return new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return ((function(Z) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V910), [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), X), V911), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), Z), V911)]), V911)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_conc), Y), V909), Z), V911)(V912));});}))));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V911)))
;});})(V472[2]))
;});})(V472[1]))
 : false);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V908), V911)))
 : Case);});})(shen_tail_call((function(V471) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(V471))) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V910), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V909), V911)), V911), V912)) : false);});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V908), V911))
))
;});});});});});});});});
}
shen_conc;

function shen_findallhelp(V913) {
  if (V913 == undefined) return shen_findallhelp;
  return (function lambda1757(V914) {return (V914 == undefined) ? lambda1757 : new Shen_tco_obj(function() {return (function lambda1756(V915) {return (V915 == undefined) ? lambda1756 : new Shen_tco_obj(function() {return (function lambda1755(V916) {return (V916 == undefined) ? lambda1755 : new Shen_tco_obj(function() {return (function lambda1754(V917) {return (V917 == undefined) ? lambda1754 : new Shen_tco_obj(function() {return (function lambda1753(V918) {return (V918 == undefined) ? lambda1753 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V915), shen_tail_call(shen_value, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V916), V917))), V917)(V918))) : Case);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_call, V914), V917), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_remember), V916), V913), V917)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, false), V917)(V918));});})));});})))))
;});});});});});});});});});});
}
shen_findallhelp;

function shen_remember(V919) {
  if (V919 == undefined) return shen_remember;
  return (function lambda1760(V920) {return (V920 == undefined) ? lambda1760 : new Shen_tco_obj(function() {return (function lambda1759(V921) {return (V921 == undefined) ? lambda1759 : new Shen_tco_obj(function() {return (function lambda1758(V922) {return (V922 == undefined) ? lambda1758 : new Shen_tco_obj(function() {return ((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, B), (shen_globals[shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V919), V921)[1]] = [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V920), V921), shen_tail_call(shen_value, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V919), V921))])), V921)(V922)));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V921)))
;});});});});});});
}
shen_remember;

function shen_findall(V923) {
  if (V923 == undefined) return shen_findall;
  return (function lambda1764(V924) {return (V924 == undefined) ? lambda1764 : new Shen_tco_obj(function() {return (function lambda1763(V925) {return (V925 == undefined) ? lambda1763 : new Shen_tco_obj(function() {return (function lambda1762(V926) {return (V926 == undefined) ? lambda1762 : new Shen_tco_obj(function() {return (function lambda1761(V927) {return (V927 == undefined) ? lambda1761 : new Shen_tco_obj(function() {return ((function(B) {return new Shen_tco_obj(function() {return ((function(A) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, A), shen_tail_call(shen_gensym, [shen_type_symbol, "a"])), V926)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, B), (shen_globals[shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), A), V926)[1]] = [])), V926)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_findallhelp), V923), V924), V925), A), V926)(V927));});})));});}))));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V926)))
;});})(shen_tail_call(shen_get_fn_js(shen_newpv), V926)))
;});});});});});});});});
}
shen_findall;

function shen_findallhelp(V913) {
  if (V913 == undefined) return shen_findallhelp;
  return (function lambda1769(V914) {return (V914 == undefined) ? lambda1769 : new Shen_tco_obj(function() {return (function lambda1768(V915) {return (V915 == undefined) ? lambda1768 : new Shen_tco_obj(function() {return (function lambda1767(V916) {return (V916 == undefined) ? lambda1767 : new Shen_tco_obj(function() {return (function lambda1766(V917) {return (V917 == undefined) ? lambda1766 : new Shen_tco_obj(function() {return (function lambda1765(V918) {return (V918 == undefined) ? lambda1765 : new Shen_tco_obj(function() {return ((function(Case) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Case, false);})) ? (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, V915), shen_tail_call(shen_value, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_lazyderef), V916), V917))), V917)(V918))) : Case);});})((shen_tail_call(shen_get_fn_js(shen_incinfs)),
  shen_tail_call(shen_tail_call(shen_tail_call(shen_call, V914), V917), (function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_remember), V916), V913), V917)((function () {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_fwhen, false), V917)(V918));});})));});})))))
;});});});});});});});});});});
}
shen_findallhelp;

function shen_remember(V919) {
  if (V919 == undefined) return shen_remember;
  return (function lambda1772(V920) {return (V920 == undefined) ? lambda1772 : new Shen_tco_obj(function() {return (function lambda1771(V921) {return (V921 == undefined) ? lambda1771 : new Shen_tco_obj(function() {return (function lambda1770(V922) {return (V922 == undefined) ? lambda1770 : new Shen_tco_obj(function() {return ((function(B) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_incinfs)),
  (shen_tail_call(shen_tail_call(shen_tail_call(shen_bind, B), (shen_globals[shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V919), V921)[1]] = [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V920), V921), shen_tail_call(shen_value, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_deref), V919), V921))])), V921)(V922)));});})(shen_tail_call(shen_get_fn_js(shen_newpv), V921)))
;});});});});});});
}
shen_remember;



//## FILE js/toplevel.js

;

function shen_shen() {return (shen_tail_call(shen_get_fn_js(shen_credits)),
  shen_get_fn_js(shen_loop)());}
shen_shen;

function shen_loop() {return (shen_tail_call(shen_get_fn_js(shen_initialise$_environment)),
  (shen_tail_call(shen_get_fn_js(shen_prompt)),
  (trap_error_js(function() {return shen_tail_call(shen_get_fn_js(shen_read_evaluate_print));}, function(E) {return shen_tail_call(shen_tail_call(shen_pr, shen_tail_call(shen_error_to_string, E)), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$stinput$asterisk$"]));}),
  shen_get_fn_js(shen_loop)())));}
shen_loop;

function shen_version(V547) {
  if (V547 == undefined) return shen_version;
  return (shen_globals[[shen_type_symbol, "$asterisk$version$asterisk$"][1]] = V547);
}
shen_version;

shen_tail_call(shen_version, "version 3.1");
;

function shen_credits() {return (shen_tail_call(shen_tail_call(shen_intoutput, "~%Shen 2010, copyright (C) 2010 Mark Tarver~%"), []),
  (shen_tail_call(shen_tail_call(shen_intoutput, "www.lambdassociates.org, ~A~%"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$version$asterisk$"]), []]),
  (shen_tail_call(shen_tail_call(shen_intoutput, "running under ~A, implementation: ~A"), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$language$asterisk$"]), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$implementation$asterisk$"]), []]]),
  (shen_tail_call(shen_intoutput, "~%port ~A ported by ~A~%")([shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$port$asterisk$"]), [shen_tuple, shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$porters$asterisk$"]), []]])))));}
shen_credits;

function shen_initialise$_environment() {return (shen_get_fn_js(shen_multiple_set)([shen_type_cons, [shen_type_symbol, "shen_$asterisk$call$asterisk$"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "shen_$asterisk$infs$asterisk$"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "shen_$asterisk$dumped$asterisk$"], [shen_type_cons, [], [shen_type_cons, [shen_type_symbol, "shen_$asterisk$process_counter$asterisk$"], [shen_type_cons, 0, [shen_type_cons, [shen_type_symbol, "shen_$asterisk$catch$asterisk$"], [shen_type_cons, 0, []]]]]]]]]]]));}
shen_initialise$_environment;

function shen_multiple_set(V548) {
  if (V548 == undefined) return shen_multiple_set;
  return (((shen_empty$question$_js(V548))) ? [] : (((shen_is_type_js(V548, shen_type_cons) && shen_is_type_js(V548[2], shen_type_cons))) ? ((shen_globals[V548[1][1]] = V548[2][1]),
  (shen_get_fn_js(shen_multiple_set)(V548[2][2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_multiple_set"]))));
}
shen_multiple_set;

function shen_destroy(V549) {
  if (V549 == undefined) return shen_destroy;
  return (shen_tail_call(declare, V549)([]));
}
shen_destroy;

(shen_globals[[shen_type_symbol, "shen_$asterisk$history$asterisk$"][1]] = []);

function shen_read_evaluate_print() {return ((function(Lineread) {return new Shen_tco_obj(function() {return ((function(History) {return new Shen_tco_obj(function() {return ((function(NewLineread) {return new Shen_tco_obj(function() {return ((function(NewHistory) {return new Shen_tco_obj(function() {return ((function(Parsed) {return new Shen_tco_obj(function() {return (shen_get_fn_js(shen_toplevel)(Parsed));});})(shen_tail_call(shen_fst, NewLineread)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_update$_history), NewLineread), History)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_retrieve_from_history_if_needed), Lineread), History)))
;});})(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$history$asterisk$"])))
;});})(shen_tail_call(shen_get_fn_js(shen_toplineread))))
;}
shen_read_evaluate_print;

function shen_retrieve_from_history_if_needed(V559) {
  if (V559 == undefined) return shen_retrieve_from_history_if_needed;
  return (function lambda1657(V560) {return (V560 == undefined) ? lambda1657 : new Shen_tco_obj(function() {return (((shen_is_type_js(V559, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V559), shen_type_cons) && (shen_is_type_js(shen_tail_call(shen_snd, V559)[2], shen_type_cons) && ((shen_empty$question$_js(shen_tail_call(shen_snd, V559)[2][2])) && (shen_is_type_js(V560, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V559)[1], shen_tail_call(shen_get_fn_js(shen_exclamation)));}) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V559)[2][1], shen_tail_call(shen_get_fn_js(shen_exclamation)));})))))))) ? ((function(PastPrint) {return new Shen_tco_obj(function() {return V560[1];});})(shen_tail_call(shen_get_fn_js(shen_prbytes), shen_tail_call(shen_snd, V560[1]))))
 : (((shen_is_type_js(V559, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V559), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V559)[1], shen_tail_call(shen_get_fn_js(shen_exclamation)));})))) ? ((function(Key$question$) {return new Shen_tco_obj(function() {return ((function(Find) {return new Shen_tco_obj(function() {return ((function(PastPrint) {return new Shen_tco_obj(function() {return Find;});})(shen_tail_call(shen_get_fn_js(shen_prbytes), shen_tail_call(shen_snd, Find))))
;});})(shen_tail_call(shen_head, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_find_past_inputs), Key$question$), V560))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make_key), shen_tail_call(shen_snd, V559)[2]), V560)))
 : (((shen_is_type_js(V559, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V559), shen_type_cons) && ((shen_empty$question$_js(shen_tail_call(shen_snd, V559)[2])) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V559)[1], shen_tail_call(shen_get_fn_js(shen_percent)));}))))) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), (function lambda1656(X) {return (X == undefined) ? lambda1656 : new Shen_tco_obj(function() {return true;});})), shen_tail_call(shen_reverse, V560)), 0),
  shen_abort()) : (((shen_is_type_js(V559, shen_tuple) && (shen_is_type_js(shen_tail_call(shen_snd, V559), shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_snd, V559)[1], shen_tail_call(shen_get_fn_js(shen_percent)));})))) ? ((function(Key$question$) {return new Shen_tco_obj(function() {return ((function(Pastprint) {return new Shen_tco_obj(function() {return shen_abort();});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), Key$question$), shen_tail_call(shen_reverse, V560)), 0)))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_make_key), shen_tail_call(shen_snd, V559)[2]), V560)))
 : V559))));});});
}
shen_retrieve_from_history_if_needed;

function shen_percent() {return 37;}
shen_percent;

function shen_exclamation() {return 33;}
shen_exclamation;

function shen_prbytes(V561) {
  if (V561 == undefined) return shen_prbytes;
  return (shen_tail_call(shen_tail_call(shen_map, (function lambda1658(Byte) {return (Byte == undefined) ? lambda1658 : new Shen_tco_obj(function() {return (shen_tail_call(shen_pr, shen_tail_call(shen_n_$gt$string, Byte))(shen_tail_call(shen_stinput, 0)));});})), V561),
  (shen_nl(1)));
}
shen_prbytes;

function shen_update$_history(V562) {
  if (V562 == undefined) return shen_update$_history;
  return (function lambda1659(V563) {return (V563 == undefined) ? lambda1659 : new Shen_tco_obj(function() {return (shen_globals[[shen_type_symbol, "shen_$asterisk$history$asterisk$"][1]] = [shen_type_cons, V562, V563]);});});
}
shen_update$_history;

function shen_toplineread() {return (shen_tail_call(shen_get_fn_js(shen_toplineread$_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))([]));}
shen_toplineread;

function shen_toplineread$_loop(V565) {
  if (V565 == undefined) return shen_toplineread$_loop;
  return (function lambda1661(V566) {return (V566 == undefined) ? lambda1661 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V565, shen_tail_call(shen_get_fn_js(shen_hat)));})) ? (shen_tail_call(shen_interror, "line read aborted")([])) : ((shen_tail_call(shen_tail_call(shen_element$question$, V565), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_newline)), [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_carriage_return)), []]])) ? ((function(Line) {return new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(Line, shen_fail_obj);}) || (shen_empty$question$_js(Line)))) ? (shen_tail_call(shen_get_fn_js(shen_toplineread$_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(shen_tail_call(shen_tail_call(shen_append, V566), [shen_type_cons, V565, []]))) : [shen_tuple, Line, V566]);});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, (function lambda1660(V567) {return (V567 == undefined) ? lambda1660 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$st$_input$gt$)(V567));});})), V566), [])))
 : (shen_tail_call(shen_get_fn_js(shen_toplineread$_loop), shen_tail_call(shen_read_byte, shen_tail_call(shen_stinput, 0)))(shen_tail_call(shen_tail_call(shen_append, V566), [shen_type_cons, V565, []])))));});});
}
shen_toplineread$_loop;

function shen_hat() {return 94;}
shen_hat;

function shen_newline() {return 10;}
shen_newline;

function shen_carriage_return() {return 13;}
shen_carriage_return;

function shen_tc(V572) {
  if (V572 == undefined) return shen_tc;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V572);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$tc$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V572);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$tc$asterisk$"][1]] = false) : (shen_tail_call(shen_interror, "tc expects a + or -")([]))));
}
shen_tc;

function shen_prompt() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])) ? (shen_tail_call(shen_intoutput, "~%~%(~A+) ")([shen_tuple, shen_tail_call(shen_length, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$history$asterisk$"])), []])) : (shen_tail_call(shen_intoutput, "~%~%(~A-) ")([shen_tuple, shen_tail_call(shen_length, shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$history$asterisk$"])), []])));}
shen_prompt;

function shen_toplevel(V573) {
  if (V573 == undefined) return shen_toplevel;
  return (shen_tail_call(shen_get_fn_js(shen_toplevel$_evaluate), V573)(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$tc$asterisk$"])));
}
shen_toplevel;

function shen_find_past_inputs(V574) {
  if (V574 == undefined) return shen_find_past_inputs;
  return (function lambda1662(V575) {return (V575 == undefined) ? lambda1662 : new Shen_tco_obj(function() {return ((function(F) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(F))) ? (shen_tail_call(shen_interror, "input not found~%")([])) : F);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_find), V574), V575)))
;});});
}
shen_find_past_inputs;

function shen_make_key(V576) {
  if (V576 == undefined) return shen_make_key;
  return (function lambda1666(V577) {return (V577 == undefined) ? lambda1666 : new Shen_tco_obj(function() {return ((function(Atom) {return new Shen_tco_obj(function() {return ((shen_tail_call(shen_integer$question$, Atom)) ? (function lambda1664(X) {return (X == undefined) ? lambda1664 : new Shen_tco_obj(function() {return shen_equal$question$_js(X, shen_tail_call(shen_tail_call(shen_nth, (Atom + 1)), shen_tail_call(shen_reverse, V577)));});}) : (function lambda1665(X) {return (X == undefined) ? lambda1665 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_prefix$question$), V576)(shen_tail_call(shen_get_fn_js(shen_trim_gubbins), shen_tail_call(shen_snd, X))));});}));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_compile, (function lambda1663(V578) {return (V578 == undefined) ? lambda1663 : new Shen_tco_obj(function() {return (shen_get_fn_js(shen_$lt$st$_input$gt$)(V578));});})), V576), [])[1]))
;});});
}
shen_make_key;

function shen_trim_gubbins(V579) {
  if (V579 == undefined) return shen_trim_gubbins;
  return (((shen_is_type_js(V579, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V579[1], shen_tail_call(shen_get_fn_js(shen_space)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V579[2])) : (((shen_is_type_js(V579, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V579[1], shen_tail_call(shen_get_fn_js(shen_newline)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V579[2])) : (((shen_is_type_js(V579, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V579[1], shen_tail_call(shen_get_fn_js(shen_carriage_return)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V579[2])) : (((shen_is_type_js(V579, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V579[1], shen_tail_call(shen_get_fn_js(shen_tab)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V579[2])) : (((shen_is_type_js(V579, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V579[1], shen_tail_call(shen_get_fn_js(shen_left_round)));}))) ? (shen_get_fn_js(shen_trim_gubbins)(V579[2])) : V579)))));
}
shen_trim_gubbins;

function shen_space() {return 32;}
shen_space;

function shen_tab() {return 9;}
shen_tab;

function shen_left_round() {return 40;}
shen_left_round;

function shen_find(V586) {
  if (V586 == undefined) return shen_find;
  return (function lambda1667(V587) {return (V587 == undefined) ? lambda1667 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V587))) ? [] : (((shen_is_type_js(V587, shen_type_cons) && shen_tail_call(shen_get_fn_js(V586), V587[1]))) ? [shen_type_cons, V587[1], shen_tail_call(shen_tail_call(shen_get_fn_js(shen_find), V586), V587[2])] : ((shen_is_type_js(V587, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_find), V586)(V587[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_find"])))));});});
}
shen_find;

function shen_prefix$question$(V598) {
  if (V598 == undefined) return shen_prefix$question$;
  return (function lambda1668(V599) {return (V599 == undefined) ? lambda1668 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V598))) ? true : (((shen_is_type_js(V598, shen_type_cons) && (shen_is_type_js(V599, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V599[1], V598[1]);})))) ? (shen_tail_call(shen_get_fn_js(shen_prefix$question$), V598[2])(V599[2])) : false));});});
}
shen_prefix$question$;

function shen_print_past_inputs(V609) {
  if (V609 == undefined) return shen_print_past_inputs;
  return (function lambda1670(V610) {return (V610 == undefined) ? lambda1670 : new Shen_tco_obj(function() {return (function lambda1669(V611) {return (V611 == undefined) ? lambda1669 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V610))) ? [shen_type_symbol, "$_"] : (((shen_is_type_js(V610, shen_type_cons) && (!shen_tail_call(shen_get_fn_js(V609), V610[1])))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), V609), V610[2])((V611 + 1))) : (((shen_is_type_js(V610, shen_type_cons) && shen_is_type_js(V610[1], shen_tuple))) ? (shen_tail_call(shen_tail_call(shen_intoutput, "~A. "), [shen_tuple, V611, []]),
  (shen_tail_call(shen_get_fn_js(shen_prbytes), shen_tail_call(shen_snd, V610[1])),
  (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_print_past_inputs), V609), V610[2])((V611 + 1))))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_print_past_inputs"])))));});});});});
}
shen_print_past_inputs;

function shen_toplevel$_evaluate(V612) {
  if (V612 == undefined) return shen_toplevel$_evaluate;
  return (function lambda1671(V613) {return (V613 == undefined) ? lambda1671 : new Shen_tco_obj(function() {return (((shen_is_type_js(V612, shen_type_cons) && (shen_is_type_js(V612[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$colon$"], V612[2][1]);}) && (shen_is_type_js(V612[2][2], shen_type_cons) && ((shen_empty$question$_js(V612[2][2][2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V613);}))))))) ? (shen_tail_call(shen_get_fn_js(shen_typecheck_and_evaluate), V612[1])(V612[2][2][1])) : (((shen_is_type_js(V612, shen_type_cons) && shen_is_type_js(V612[2], shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_toplevel$_evaluate), [shen_type_cons, V612[1], []]), V613),
  (((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"]), [shen_type_symbol, "shen_hushed"]);})) ? [shen_type_symbol, "shen_skip"] : shen_tail_call(shen_nl, 1)),
  (shen_tail_call(shen_get_fn_js(shen_toplevel$_evaluate), V612[2])(V613)))) : (((shen_is_type_js(V612, shen_type_cons) && ((shen_empty$question$_js(V612[2])) && shen_tail_call(function() {return shen_equal$question$_js(true, V613);})))) ? (shen_tail_call(shen_get_fn_js(shen_typecheck_and_evaluate), V612[1])(shen_tail_call(shen_gensym, [shen_type_symbol, "A"]))) : (((shen_is_type_js(V612, shen_type_cons) && ((shen_empty$question$_js(V612[2])) && shen_tail_call(function() {return shen_equal$question$_js(false, V613);})))) ? ((function(Eval) {return new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"]), [shen_type_symbol, "shen_hushed"]);}) || shen_tail_call(function() {return shen_equal$question$_js(Eval, [shen_type_symbol, "shen_unhushed"]);}))) ? [shen_type_symbol, "shen_skip"] : (shen_print(Eval)));});})(shen_tail_call(shen_eval_without_macros, V612[1])))
 : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_toplevel$_evaluate"]))))));});});
}
shen_toplevel$_evaluate;

function shen_typecheck_and_evaluate(V614) {
  if (V614 == undefined) return shen_typecheck_and_evaluate;
  return (function lambda1672(V615) {return (V615 == undefined) ? lambda1672 : new Shen_tco_obj(function() {return ((function(Typecheck) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Typecheck, false);})) ? (shen_tail_call(shen_interror, "type error~%")([])) : ((function(Eval) {return new Shen_tco_obj(function() {return ((function(Type) {return new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"]), [shen_type_symbol, "shen_hushed"]);}) || shen_tail_call(function() {return shen_equal$question$_js(V614, [shen_type_symbol, "shen_unhushed"]);}))) ? [shen_type_symbol, "shen_skip"] : (shen_tail_call(shen_intoutput, "~S : ~R")([shen_tuple, Eval, [shen_tuple, Type, []]])));});})(shen_tail_call(shen_get_fn_js(shen_pretty_type), Typecheck)))
;});})(shen_tail_call(shen_eval_without_macros, V614)))
);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_typecheck), V614), V615)))
;});});
}
shen_typecheck_and_evaluate;

function shen_pretty_type(V616) {
  if (V616 == undefined) return shen_pretty_type;
  return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mult$_subst), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$alphabet$asterisk$"])), shen_tail_call(shen_get_fn_js(shen_extract_pvars), V616))(V616));
}
shen_pretty_type;

function shen_extract_pvars(V621) {
  if (V621 == undefined) return shen_extract_pvars;
  return ((shen_tail_call(shen_get_fn_js(shen_pvar$question$), V621)) ? [shen_type_cons, V621, []] : ((shen_is_type_js(V621, shen_type_cons)) ? (shen_tail_call(shen_union, shen_tail_call(shen_get_fn_js(shen_extract_pvars), V621[1]))(shen_tail_call(shen_get_fn_js(shen_extract_pvars), V621[2]))) : []));
}
shen_extract_pvars;

function shen_mult$_subst(V626) {
  if (V626 == undefined) return shen_mult$_subst;
  return (function lambda1674(V627) {return (V627 == undefined) ? lambda1674 : new Shen_tco_obj(function() {return (function lambda1673(V628) {return (V628 == undefined) ? lambda1673 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V626))) ? V628 : (((shen_empty$question$_js(V627))) ? V628 : (((shen_is_type_js(V626, shen_type_cons) && shen_is_type_js(V627, shen_type_cons))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mult$_subst), V626[2]), V627[2])(shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V626[1]), V627[1]), V628))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_mult$_subst"])))));});});});});
}
shen_mult$_subst;


shen_shen()
