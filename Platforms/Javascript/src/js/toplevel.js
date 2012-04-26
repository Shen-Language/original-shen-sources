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

