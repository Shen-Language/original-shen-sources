function shen_pr_help(V5494) {
  if (V5494 == undefined) return shen_pr_help;
  return (function lambda1719(V5495) {return (V5495 == undefined) ? lambda1719 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("", V5494);})) ? true : ((shen_tail_call(shen_get_fn_js(shen_$plus$string$question$), V5494)) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_write_byte), shen_tail_call(shen_get_fn_js(shen_unit_string_$gt$byte), V5494[0])), V5495),
  (shen_tail_call(shen_get_fn_js(shen_pr_help), shen_tail_call(shen_tlstr, V5494))(V5495))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_pr_help"]))));});});
}
shen_pr_help;

function shen_pr(V5496) {
  if (V5496 == undefined) return shen_pr;
  return (function lambda1720(V5497) {return (V5497 == undefined) ? lambda1720 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_pr_help), V5496), V5497),
  V5496);});});
}
shen_pr;

function shen_print(V5498) {
  if (V5498 == undefined) return shen_print;
  return (shen_tail_call(shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), [shen_type_cons, "~", [shen_type_cons, "S", []]]), [shen_tuple, V5498, [shen_type_symbol, "shen_skip"]])), shen_tail_call(shen_stoutput, 0)),
  V5498);
}
shen_print;

function shen_format(V5499) {
  if (V5499 == undefined) return shen_format;
  return (function lambda1722(V5500) {return (V5500 == undefined) ? lambda1722 : new Shen_tco_obj(function() {return (function lambda1721(V5501) {return (V5501 == undefined) ? lambda1721 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(true, V5499);})) ? (shen_tail_call(shen_intoutput, V5500)([shen_tuple, V5501, []])) : ((shen_tail_call(function() {return shen_equal$question$_js(false, V5499);})) ? (shen_tail_call(shen_intmake_string, V5500)([shen_tuple, V5501, []])) : (shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_explode, V5500)), V5501))(V5499))));});});});});
}
shen_format;

function shen_intoutput(V5504) {
  if (V5504 == undefined) return shen_intoutput;
  return (function lambda1723(V5505) {return (V5505 == undefined) ? lambda1723 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$hush$asterisk$"])) ? "Shen hushed" : (shen_tail_call(shen_pr, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V5504)), V5505))(shen_tail_call(shen_stoutput, 0))));});});
}
shen_intoutput;

function shen_interror(V5506) {
  if (V5506 == undefined) return shen_interror;
  return (function lambda1724(V5507) {return (V5507 == undefined) ? lambda1724 : new Shen_tco_obj(function() {return (shen_simple_error(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V5506)), V5507)));});});
}
shen_interror;

function shen_intmake_string(V5508) {
  if (V5508 == undefined) return shen_intmake_string;
  return (function lambda1725(V5509) {return (V5509 == undefined) ? lambda1725 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_ms_h), shen_tail_call(shen_get_fn_js(shen_explode_string), V5508))(V5509));});});
}
shen_intmake_string;

function shen_ms_h(V5512) {
  if (V5512 == undefined) return shen_ms_h;
  return (function lambda1726(V5513) {return (V5513 == undefined) ? lambda1726 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5512))) ? "" : (((shen_is_type_js(V5512, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("~", V5512[1]);}) && (shen_is_type_js(V5512[2], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js("%", V5512[2][1]);}))))) ? (shen_tail_call(shen_n_$gt$string, 10) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V5512[2][2]), V5513)) : (((shen_is_type_js(V5512, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js("~", V5512[1]);}) && (shen_is_type_js(V5512[2], shen_type_cons) && (shen_is_type_js(V5513, shen_tuple) && shen_tail_call(shen_tail_call(shen_element$question$, V5512[2][1]), [shen_type_cons, "A", [shen_type_cons, "S", [shen_type_cons, "R", []]]])))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V5512[2][1]), shen_tail_call(shen_fst, V5513)) + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V5512[2][2]), shen_tail_call(shen_snd, V5513))) : ((shen_is_type_js(V5512, shen_type_cons)) ? (V5512[1] + shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ms_h), V5512[2]), V5513)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_ms_h"]))))));});});
}
shen_ms_h;

function shen_ob_$gt$str(V5514) {
  if (V5514 == undefined) return shen_ob_$gt$str;
  return (function lambda1730(V5515) {return (V5515 == undefined) ? lambda1730 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5515))) ? ((shen_tail_call(function() {return shen_equal$question$_js(V5514, "R");})) ? "()" : "[]") : ((shen_tail_call(function() {return shen_equal$question$_js(V5515, shen_tail_call(shen_vector, 0));})) ? "<>" : ((shen_is_type_js(V5515, shen_type_cons)) ? (shen_get_fn_js(shen_cn_all)(shen_tail_call(shen_tail_call(shen_append, ((shen_tail_call(function() {return shen_equal$question$_js(V5514, "R");})) ? [shen_type_cons, "(", []] : [shen_type_cons, "[", []])), shen_tail_call(shen_tail_call(shen_append, [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V5514), V5515[1]), []]), shen_tail_call(shen_tail_call(shen_append, shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"])), (function lambda1727(Z) {return (Z == undefined) ? lambda1727 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V5514), Z), []]];});})), V5515[2])), ((shen_tail_call(function() {return shen_equal$question$_js(V5514, "R");})) ? [shen_type_cons, ")", []] : [shen_type_cons, "]", []])))))) : ((shen_vector$question$_js(V5515)) ? ((function(L) {return new Shen_tco_obj(function() {return ((function(E) {return new Shen_tco_obj(function() {return ((function(V) {return new Shen_tco_obj(function() {return V;});})(("<" + (E + ">"))))
;});})(shen_tail_call(shen_tlstr, shen_tail_call(shen_get_fn_js(shen_cn_all), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"]) - 1)), (function lambda1728(Z) {return (Z == undefined) ? lambda1728 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V5514), Z), []]];});})), L)))))
;});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V5515), 1)))
 : ((((!(typeof(V5515) == 'string')) && shen_absvector$question$_js(V5515))) ? new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), "A"), shen_tail_call(shen_absvector_ref_js(V5515, 0), V5515));}, function(Ignore) {return shen_tail_call((function(L) {return new Shen_tco_obj(function() {return shen_tail_call((function(E) {return new Shen_tco_obj(function() {return shen_tail_call((function(V) {return new Shen_tco_obj(function() {return V;});}), ("<" + (E + ">")))
;});}), shen_tail_call(shen_tlstr, shen_tail_call(shen_get_fn_js(shen_cn_all), shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (shen_tail_call(shen_value, [shen_type_symbol, "$asterisk$maximum_print_sequence_size$asterisk$"]) - 1)), (function lambda1729(Z) {return (Z == undefined) ? lambda1729 : new Shen_tco_obj(function() {return [shen_type_cons, " ", [shen_type_cons, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_ob_$gt$str), V5514), Z), []]];});})), L))))
;});}), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V5515), 0))
;});}) : (((shen_tail_call(function() {return shen_equal$question$_js(V5514, "A");}) && (typeof(V5515) == 'string'))) ? V5515 : (shen_str(V5515))))))));});});
}
shen_ob_$gt$str;

function shen_tuple(V5516) {
  if (V5516 == undefined) return shen_tuple;
  return (shen_tail_call(shen_intmake_string, "(@p ~S ~S)")([shen_tuple, shen_tail_call(shen_fst, V5516), [shen_tuple, shen_tail_call(shen_snd, V5516), []]]));
}
shen_tuple;

function shen_cn_all(V5517) {
  if (V5517 == undefined) return shen_cn_all;
  return (((shen_empty$question$_js(V5517))) ? "" : ((shen_is_type_js(V5517, shen_type_cons)) ? (V5517[1] + shen_tail_call(shen_get_fn_js(shen_cn_all), V5517[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_cn_all"]))));
}
shen_cn_all;

function shen_xmapcan(V5530) {
  if (V5530 == undefined) return shen_xmapcan;
  return (function lambda1732(V5531) {return (V5531 == undefined) ? lambda1732 : new Shen_tco_obj(function() {return (function lambda1731(V5532) {return (V5532 == undefined) ? lambda1731 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V5532))) ? [] : ((shen_tail_call(function() {return shen_equal$question$_js(0, V5530);})) ? [shen_type_cons, "... etc", []] : ((shen_is_type_js(V5532, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(V5531), V5532[1]))(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_xmapcan), (V5530 - 1)), V5531), V5532[2]))) : [shen_type_cons, " |", shen_tail_call(shen_get_fn_js(V5531), V5532)])));});});});});
}
shen_xmapcan;

function shen_vector_$gt$list(V5533) {
  if (V5533 == undefined) return shen_vector_$gt$list;
  return (function lambda1733(V5534) {return (V5534 == undefined) ? lambda1733 : new Shen_tco_obj(function() {return ((function(Y) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Y, [shen_type_symbol, "shen_out_of_range"]);})) ? [] : [shen_type_cons, Y, shen_tail_call(shen_tail_call(shen_get_fn_js(shen_vector_$gt$list), V5533), (V5534 + 1))]);});})(trap_error_js(function() {return shen_absvector_ref_js(V5533, V5534);}, function(E) {return [shen_type_symbol, "shen_out_of_range"];})))
;});});
}
shen_vector_$gt$list;

