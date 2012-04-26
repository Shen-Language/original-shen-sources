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

