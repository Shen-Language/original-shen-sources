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
