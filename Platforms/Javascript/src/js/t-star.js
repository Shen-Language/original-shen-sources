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

