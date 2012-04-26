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

