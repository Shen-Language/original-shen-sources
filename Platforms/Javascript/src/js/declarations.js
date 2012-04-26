/*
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

