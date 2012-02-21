shen_globals[str_js_from_shen_js("*home-directory*")] = ""

/*
stream_in -> [tag, get]
stream_out -> [tag, put]
*/

function shen_open_js(type, name, dir) {
	//puts_js("shen_open_js " + type + " '" + name + "' " + dir + "\n")
  if (type[1] != "file")
    return shen_fail_obj
  var fn = shen_globals["$asterisk$home_directory$asterisk$"] + name
  if (dir[1] == "shen_in") {
		//puts_js("  opening file '" + fn + "'\n");
		try {
			var s = read(fn)
		} catch(e) {
			shen_error(e)
			return shen_fail_obj
		}
		//puts_js("  read " + s.length + " b\n")
    return [shen_type_stream_in,
            function(stream) {
              return shen_file_instream_get_js(stream, s, 0)
            }]
  } else if (dir[1] == "shen_out") {
		//puts_js("  !! out\n")
		shen_error("Writing files is not supported in cli interpreter")
    return shen_fail_obj
  }
	//puts_js("  !! unsupported open flags\n")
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
    stream[1] = (function(stream) {return -1})
    return -1
  }
  stream[1] = (function(stream) {
    return shen_file_instream_get_js(stream, s, pos + 1)
  })

  return s[pos].charCodeAt(0)
}

function shen_read_byte_js(stream) {
  return stream[1](stream)
}

function shen_close_js(stream) {
  switch (stream[0]) {
    case shen_type_stream_in:
      stream[1] = (function(stream) {return -1});
      break;
  }
  return []
}

try {
  puts_js = putstr;
} catch (e) {
  puts_js = write;
}

function shen_write_byte_js(byte, stream) {
	//print("# write_byte '" + byte + "' " + stream + "")
  if (stream == shen_globals["$asterisk$stoutput$asterisk$"]) {
    puts_js(String.fromCharCode(byte))
    return []
  }
}

shen_write_byte = (function lambda4049(X) {return (X == undefined) ? lambda4049 : new Shen_tco_obj(function() {return (function lambda4048(Y) {return (Y == undefined) ? lambda4048 : new Shen_tco_obj(function() {return shen_write_byte_js(X, Y);});});});});

function shen_repl_read_byte_js(stream, s, pos) {
	if (s == null) {
		stream[1] = (function(stream) {return -1})
		return -1
	} else if (s.length <= pos) {
    stream[1] = (function(stream) {
      return shen_repl_read_byte_js(stream, readline(), 0)
    })
		return shen_newline()
  } else {
    stream[1] = (function(stream) {
      return shen_repl_read_byte_js(stream, s, pos + 1)
    })
	}
  return s[pos].charCodeAt(0)
}

function
shen_open_repl_js()
{
  var fin = [shen_type_stream_in,
              (function(stream) {
                return shen_repl_read_byte_js(stream, readline(), 0)
              })];
  var fout = [shen_type_stream_out, (function() {return -1})]

  shen_globals[str_js_from_shen_js("*stinput*")] = fin
  shen_globals[str_js_from_shen_js("*stoutput*")] = fout
}

shen_open_repl_js()
