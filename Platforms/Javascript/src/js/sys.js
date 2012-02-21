function shen_eval(V4329) {
  if (V4329 == undefined) return shen_eval;
  return ((function(Macroexpand) {return new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(shen_packaged$question$), Macroexpand)) ? (shen_tail_call(shen_map, shen_eval_without_macros)(shen_tail_call(shen_get_fn_js(shen_package_contents), Macroexpand))) : (shen_eval_without_macros(Macroexpand)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_walk), shen_macroexpand), V4329)))
;
}
shen_eval;

function shen_packaged$question$(V4336) {
  if (V4336 == undefined) return shen_packaged$question$;
  return (((shen_is_type_js(V4336, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V4336[1]);}) && (shen_is_type_js(V4336[2], shen_type_cons) && shen_is_type_js(V4336[2][2], shen_type_cons))))) ? true : false);
}
shen_packaged$question$;

function shen_external(V4337) {
  if (V4337 == undefined) return shen_external;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V4337), [shen_type_symbol, "shen_external_symbols"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "package ~A has not been used.~"), []);});});
}
shen_external;

function shen_package_contents(V4340) {
  if (V4340 == undefined) return shen_package_contents;
  return (((shen_is_type_js(V4340, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V4340[1]);}) && (shen_is_type_js(V4340[2], shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "null"], V4340[2][1]);}) && shen_is_type_js(V4340[2][2], shen_type_cons)))))) ? V4340[2][2][2] : (((shen_is_type_js(V4340, shen_type_cons) && (shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "package"], V4340[1]);}) && (shen_is_type_js(V4340[2], shen_type_cons) && shen_is_type_js(V4340[2][2], shen_type_cons))))) ? (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_packageh), V4340[2][1]), V4340[2][2][1])([shen_type_symbol, "Code"])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_package_contents"]))));
}
shen_package_contents;

function shen_walk(V4341) {
  if (V4341 == undefined) return shen_walk;
  return (function lambda1552(V4342) {return (V4342 == undefined) ? lambda1552 : new Shen_tco_obj(function() {return ((shen_is_type_js(V4342, shen_type_cons)) ? (shen_get_fn_js(V4341)(shen_tail_call(shen_tail_call(shen_map, (function lambda1551(Z) {return (Z == undefined) ? lambda1551 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_walk), V4341)(Z));});})), V4342))) : (shen_get_fn_js(V4341)(V4342)));});});
}
shen_walk;

function shen_compile(V4343) {
  if (V4343 == undefined) return shen_compile;
  return (function lambda1554(V4344) {return (V4344 == undefined) ? lambda1554 : new Shen_tco_obj(function() {return (function lambda1553(V4345) {return (V4345 == undefined) ? lambda1553 : new Shen_tco_obj(function() {return ((function(O) {return new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(shen_fail_obj, O);}) || (!(shen_empty$question$_js(shen_tail_call(shen_fst, O)))))) ? (shen_tail_call(shen_get_fn_js(shen_compile_error), O)(V4345)) : (shen_snd(O)));});})(shen_tail_call(shen_get_fn_js(V4343), [shen_tuple, V4344, []])))
;});});});});
}
shen_compile;

function shen_compile_error(V4358) {
  if (V4358 == undefined) return shen_compile_error;
  return (function lambda1555(V4359) {return (V4359 == undefined) ? lambda1555 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4359))) ? shen_fail_obj : (((shen_is_type_js(V4358, shen_tuple) && shen_is_type_js(shen_tail_call(shen_fst, V4358), shen_type_cons))) ? (shen_get_fn_js(V4359)(shen_tail_call(shen_fst, V4358))) : (shen_tail_call(shen_interror, "syntax error~%")([]))));});});
}
shen_compile_error;

function shen_$lt$e$gt$(V4364) {
  if (V4364 == undefined) return shen_$lt$e$gt$;
  return ((shen_is_type_js(V4364, shen_tuple)) ? [shen_tuple, shen_tail_call(shen_fst, V4364), []] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "$lt$e$gt$"])));
}
shen_$lt$e$gt$;

function shen_fail_if(V4365) {
  if (V4365 == undefined) return shen_fail_if;
  return (function lambda1556(V4366) {return (V4366 == undefined) ? lambda1556 : new Shen_tco_obj(function() {return ((shen_tail_call(shen_get_fn_js(V4365), V4366)) ? shen_fail_obj : V4366);});});
}
shen_fail_if;

function shen_$at$s(V4367) {
  if (V4367 == undefined) return shen_$at$s;
  return (function lambda1557(V4368) {return (V4368 == undefined) ? lambda1557 : new Shen_tco_obj(function() {return (V4367 + V4368);});});
}
shen_$at$s;

function shen_tc$question$(V4373) {
  if (V4373 == undefined) return shen_tc$question$;
  return (shen_value([shen_type_symbol, "shen_$asterisk$tc$asterisk$"]));
}
shen_tc$question$;

function shen_ps(V4374) {
  if (V4374 == undefined) return shen_ps;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_tail_call(shen_get, V4374), [shen_type_symbol, "shen_source"]), shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$property_vector$asterisk$"]));}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "~A not found.~%"), [shen_tuple, V4374, []]);});});
}
shen_ps;

function shen_explode(V4375) {
  if (V4375 == undefined) return shen_explode;
  return (((typeof(V4375) == 'string')) ? (shen_get_fn_js(shen_explode_string)(V4375)) : (shen_explode(shen_tail_call(shen_tail_call(shen_intmake_string, "~A"), [shen_tuple, V4375, []]))));
}
shen_explode;

function shen_explode_string(V4376) {
  if (V4376 == undefined) return shen_explode_string;
  return ((shen_tail_call(function() {return shen_equal$question$_js("", V4376);})) ? [] : ((function(S) {return new Shen_tco_obj(function() {return ((function(Ss) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Ss, [shen_type_symbol, "shen_eos"]);})) ? [] : [shen_type_cons, S, shen_tail_call(shen_get_fn_js(shen_explode_string), Ss)]);});})(shen_tail_call(shen_tlstr, V4376)))
;});})(V4376[0]))
);
}
shen_explode_string;

function shen_stinput(V4381) {
  if (V4381 == undefined) return shen_stinput;
  return (shen_value([shen_type_symbol, "$asterisk$stinput$asterisk$"]));
}
shen_stinput;

function shen_stoutput(V4386) {
  if (V4386 == undefined) return shen_stoutput;
  return (shen_value([shen_type_symbol, "$asterisk$stoutput$asterisk$"]));
}
shen_stoutput;

function shen_$plus$vector$question$(V4387) {
  if (V4387 == undefined) return shen_$plus$vector$question$;
  return (shen_absvector$question$_js(V4387) && (shen_absvector_ref_js(V4387, 0) > 0));
}
shen_$plus$vector$question$;


function shen_fillvector(V4391) {
  if (V4391 == undefined) return shen_fillvector;
  return (function lambda1560(V4392) {return (V4392 == undefined) ? lambda1560 : new Shen_tco_obj(function() {return (function lambda1559(V4393) {return (V4393 == undefined) ? lambda1559 : new Shen_tco_obj(function() {return (function lambda1558(V4394) {return (V4394 == undefined) ? lambda1558 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4393, V4392);})) ? V4391 : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fillvector), shen_absvector_set_js(V4391, V4392, V4394)), (1 + V4392)), V4393)(V4394)));});});});});});});
}
shen_fillvector;


function shen_vector_$gt$(V4397) {
  if (V4397 == undefined) return shen_vector_$gt$;
  return (function lambda1562(V4398) {return (V4398 == undefined) ? lambda1562 : new Shen_tco_obj(function() {return (function lambda1561(V4399) {return (V4399 == undefined) ? lambda1561 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4398, 0);})) ? (shen_tail_call(shen_interror, "cannot access 0th element of a vector~%")([])) : shen_absvector_set_js(V4397, V4398, V4399));});});});});
}
shen_vector_$gt$;

function shen_$lt$_vector(V4400) {
  if (V4400 == undefined) return shen_$lt$_vector;
  return (function lambda1563(V4401) {return (V4401 == undefined) ? lambda1563 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4401, 0);})) ? (shen_tail_call(shen_interror, "cannot access 0th element of a vector~%")([])) : ((function(VectorElement) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(VectorElement, shen_fail_obj);})) ? (shen_tail_call(shen_interror, "vector element not found~%")([])) : VectorElement);});})(shen_absvector_ref_js(V4400, V4401)))
);});});
}
shen_$lt$_vector;

function shen_posint$question$(V4402) {
  if (V4402 == undefined) return shen_posint$question$;
  return (shen_tail_call(shen_integer$question$, V4402) && (V4402 >= 0));
}
shen_posint$question$;

function shen_limit(V4403) {
  if (V4403 == undefined) return shen_limit;
  return shen_absvector_ref_js(V4403, 0);
}
shen_limit;


function shen_variable$question$(V4405) {
  if (V4405 == undefined) return shen_variable$question$;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call((function(String) {return new Shen_tco_obj(function() {return shen_tail_call((function(Unit) {return new Shen_tco_obj(function() {return shen_tail_call(shen_tail_call(shen_element$question$, Unit), [shen_type_cons, "A", [shen_type_cons, "B", [shen_type_cons, "C", [shen_type_cons, "D", [shen_type_cons, "E", [shen_type_cons, "F", [shen_type_cons, "G", [shen_type_cons, "H", [shen_type_cons, "I", [shen_type_cons, "J", [shen_type_cons, "K", [shen_type_cons, "L", [shen_type_cons, "M", [shen_type_cons, "N", [shen_type_cons, "O", [shen_type_cons, "P", [shen_type_cons, "Q", [shen_type_cons, "R", [shen_type_cons, "S", [shen_type_cons, "T", [shen_type_cons, "U", [shen_type_cons, "V", [shen_type_cons, "W", [shen_type_cons, "X", [shen_type_cons, "Y", [shen_type_cons, "Z", []]]]]]]]]]]]]]]]]]]]]]]]]]]);});}), String[0])
;});}), shen_tail_call(shen_str, V4405))
;}, function(E) {return false;});});
}
shen_variable$question$;

function shen_gensym(V4406) {
  if (V4406 == undefined) return shen_gensym;
  return (shen_tail_call(shen_concat, V4406)((shen_globals[[shen_type_symbol, "shen_$asterisk$gensym$asterisk$"][1]] = (1 + shen_tail_call(shen_value, [shen_type_symbol, "shen_$asterisk$gensym$asterisk$"])))));
}
shen_gensym;

function shen_concat(V4407) {
  if (V4407 == undefined) return shen_concat;
  return (function lambda1564(V4408) {return (V4408 == undefined) ? lambda1564 : new Shen_tco_obj(function() {return shen_intern_js((shen_tail_call(shen_str, V4407) + shen_tail_call(shen_str, V4408)));});});
}
shen_concat;


function shen_fst(V4411) {
  if (V4411 == undefined) return shen_fst;
  return shen_absvector_ref_js(V4411, 1);
}
shen_fst;

function shen_snd(V4412) {
  if (V4412 == undefined) return shen_snd;
  return shen_absvector_ref_js(V4412, 2);
}
shen_snd;

function shen_tuple$question$(V4413) {
  if (V4413 == undefined) return shen_tuple$question$;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return (shen_absvector$question$_js(V4413) && shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "shen_tuple"], shen_absvector_ref_js(V4413, 0));}));}, function(E) {return false;});});
}
shen_tuple$question$;

function shen_append(V4414) {
  if (V4414 == undefined) return shen_append;
  return (function lambda1565(V4415) {return (V4415 == undefined) ? lambda1565 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4414))) ? V4415 : ((shen_is_type_js(V4414, shen_type_cons)) ? [shen_type_cons, V4414[1], shen_tail_call(shen_tail_call(shen_append, V4414[2]), V4415)] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "append"]))));});});
}
shen_append;

function shen_$at$v(V4416) {
  if (V4416 == undefined) return shen_$at$v;
  return (function lambda1566(V4417) {return (V4417 == undefined) ? lambda1566 : new Shen_tco_obj(function() {return ((function(Limit) {return new Shen_tco_obj(function() {return ((function(NewVector) {return new Shen_tco_obj(function() {return ((function(X$plus$NewVector) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Limit, 0);})) ? X$plus$NewVector : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_$at$v_help), V4417), 1), Limit)(X$plus$NewVector)));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_vector_$gt$, NewVector), 1), V4416)))
;});})(shen_tail_call(shen_vector, (Limit + 1))))
;});})(shen_tail_call(shen_limit, V4417)))
;});});
}
shen_$at$v;

function shen_$at$v_help(V4418) {
  if (V4418 == undefined) return shen_$at$v_help;
  return (function lambda1569(V4419) {return (V4419 == undefined) ? lambda1569 : new Shen_tco_obj(function() {return (function lambda1568(V4420) {return (V4420 == undefined) ? lambda1568 : new Shen_tco_obj(function() {return (function lambda1567(V4421) {return (V4421 == undefined) ? lambda1567 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4420, V4419);})) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V4418), V4421), V4420)((V4420 + 1))) : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_$at$v_help), V4418), (V4419 + 1)), V4420)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V4418), V4421), V4419), (V4419 + 1)))));});});});});});});
}
shen_$at$v_help;

function shen_copyfromvector(V4423) {
  if (V4423 == undefined) return shen_copyfromvector;
  return (function lambda1572(V4424) {return (V4424 == undefined) ? lambda1572 : new Shen_tco_obj(function() {return (function lambda1571(V4425) {return (V4425 == undefined) ? lambda1571 : new Shen_tco_obj(function() {return (function lambda1570(V4426) {return (V4426 == undefined) ? lambda1570 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_vector_$gt$, V4424), V4426)(shen_tail_call(shen_tail_call(shen_$lt$_vector, V4423), V4425)));});});});});});});
}
shen_copyfromvector;

function shen_hdv(V4427) {
  if (V4427 == undefined) return shen_hdv;
  return new Shen_tco_obj(function() {return trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_$lt$_vector, V4427), 1);}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "hdv needs a non-empty vector as an argument; not ~S~%"), [shen_tuple, V4427, []]);});});
}
shen_hdv;

function shen_tlv(V4428) {
  if (V4428 == undefined) return shen_tlv;
  return ((function(Limit) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Limit, 0);})) ? (shen_tail_call(shen_interror, "cannot take the tail of the empty vector~%")([])) : ((shen_tail_call(function() {return shen_equal$question$_js(Limit, 1);})) ? (shen_vector(0)) : ((function(NewVector) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_tlv_help), V4428), 2), Limit)(shen_tail_call(shen_vector, (Limit - 1))));});})(shen_tail_call(shen_vector, (Limit - 1))))
));});})(shen_tail_call(shen_limit, V4428)))
;
}
shen_tlv;

function shen_tlv_help(V4429) {
  if (V4429 == undefined) return shen_tlv_help;
  return (function lambda1575(V4430) {return (V4430 == undefined) ? lambda1575 : new Shen_tco_obj(function() {return (function lambda1574(V4431) {return (V4431 == undefined) ? lambda1574 : new Shen_tco_obj(function() {return (function lambda1573(V4432) {return (V4432 == undefined) ? lambda1573 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4431, V4430);})) ? (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V4429), V4432), V4431)((V4431 - 1))) : (shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_tlv_help), V4429), (V4430 + 1)), V4431)(shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_copyfromvector), V4429), V4432), V4430), (V4430 - 1)))));});});});});});});
}
shen_tlv_help;

function shen_assoc(V4442) {
  if (V4442 == undefined) return shen_assoc;
  return (function lambda1576(V4443) {return (V4443 == undefined) ? lambda1576 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4443))) ? [] : (((shen_is_type_js(V4443, shen_type_cons) && (shen_is_type_js(V4443[1], shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4443[1][1], V4442);})))) ? V4443[1] : ((shen_is_type_js(V4443, shen_type_cons)) ? (shen_tail_call(shen_assoc, V4442)(V4443[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "assoc"])))));});});
}
shen_assoc;

function shen_boolean$question$(V4449) {
  if (V4449 == undefined) return shen_boolean$question$;
  return ((shen_tail_call(function() {return shen_equal$question$_js(true, V4449);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js(false, V4449);})) ? true : false));
}
shen_boolean$question$;

function shen_nl(V4450) {
  if (V4450 == undefined) return shen_nl;
  return ((shen_tail_call(function() {return shen_equal$question$_js(0, V4450);})) ? 0 : (shen_tail_call(shen_tail_call(shen_intoutput, "~%"), []),
  (shen_nl((V4450 - 1)))));
}
shen_nl;

function shen_difference(V4453) {
  if (V4453 == undefined) return shen_difference;
  return (function lambda1577(V4454) {return (V4454 == undefined) ? lambda1577 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4453))) ? [] : ((shen_is_type_js(V4453, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_element$question$, V4453[1]), V4454)) ? (shen_tail_call(shen_difference, V4453[2])(V4454)) : [shen_type_cons, V4453[1], shen_tail_call(shen_tail_call(shen_difference, V4453[2]), V4454)]) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "difference"]))));});});
}
shen_difference;

function shen_do(V4455) {
  if (V4455 == undefined) return shen_do;
  return (function lambda1578(V4456) {return (V4456 == undefined) ? lambda1578 : new Shen_tco_obj(function() {return V4456;});});
}
shen_do;

function shen_element$question$(V4465) {
  if (V4465 == undefined) return shen_element$question$;
  return (function lambda1579(V4466) {return (V4466 == undefined) ? lambda1579 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4466))) ? false : (((shen_is_type_js(V4466, shen_type_cons) && shen_tail_call(function() {return shen_equal$question$_js(V4466[1], V4465);}))) ? true : ((shen_is_type_js(V4466, shen_type_cons)) ? (shen_tail_call(shen_element$question$, V4465)(V4466[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "element$question$"])))));});});
}
shen_element$question$;


function shen_fix(V4473) {
  if (V4473 == undefined) return shen_fix;
  return (function lambda1580(V4474) {return (V4474 == undefined) ? lambda1580 : new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fix_help), V4473), V4474)(shen_tail_call(shen_get_fn_js(V4473), V4474)));});});
}
shen_fix;

function shen_fix_help(V4481) {
  if (V4481 == undefined) return shen_fix_help;
  return (function lambda1582(V4482) {return (V4482 == undefined) ? lambda1582 : new Shen_tco_obj(function() {return (function lambda1581(V4483) {return (V4483 == undefined) ? lambda1581 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4483, V4482);})) ? V4483 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_fix_help), V4481), V4483)(shen_tail_call(shen_get_fn_js(V4481), V4483))));});});});});
}
shen_fix_help;

function shen_put(V4485) {
  if (V4485 == undefined) return shen_put;
  return (function lambda1585(V4486) {return (V4486 == undefined) ? lambda1585 : new Shen_tco_obj(function() {return (function lambda1584(V4487) {return (V4487 == undefined) ? lambda1584 : new Shen_tco_obj(function() {return (function lambda1583(V4488) {return (V4488 == undefined) ? lambda1583 : new Shen_tco_obj(function() {return ((function(N) {return new Shen_tco_obj(function() {return ((function(Entry) {return new Shen_tco_obj(function() {return ((function(Change) {return new Shen_tco_obj(function() {return V4487;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_vector_$gt$, V4488), N), shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_change_pointer_value), V4485), V4486), V4487), Entry))))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_$lt$_vector, V4488), N);}, function(E) {return [];})))
;});})(shen_tail_call(shen_tail_call(shen_hash, V4485), shen_tail_call(shen_limit, V4488))))
;});});});});});});
}
shen_put;

function shen_change_pointer_value(V4491) {
  if (V4491 == undefined) return shen_change_pointer_value;
  return (function lambda1588(V4492) {return (V4492 == undefined) ? lambda1588 : new Shen_tco_obj(function() {return (function lambda1587(V4493) {return (V4493 == undefined) ? lambda1587 : new Shen_tco_obj(function() {return (function lambda1586(V4494) {return (V4494 == undefined) ? lambda1586 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4494))) ? [shen_type_cons, [shen_type_cons, [shen_type_cons, V4491, [shen_type_cons, V4492, []]], V4493], []] : (((shen_is_type_js(V4494, shen_type_cons) && (shen_is_type_js(V4494[1], shen_type_cons) && (shen_is_type_js(V4494[1][1], shen_type_cons) && (shen_is_type_js(V4494[1][1][2], shen_type_cons) && ((shen_empty$question$_js(V4494[1][1][2][2])) && (shen_tail_call(function() {return shen_equal$question$_js(V4494[1][1][2][1], V4492);}) && shen_tail_call(function() {return shen_equal$question$_js(V4494[1][1][1], V4491);})))))))) ? [shen_type_cons, [shen_type_cons, V4494[1][1], V4493], V4494[2]] : ((shen_is_type_js(V4494, shen_type_cons)) ? [shen_type_cons, V4494[1], shen_tail_call(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_change_pointer_value), V4491), V4492), V4493), V4494[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_change_pointer_value"])))));});});});});});});
}
shen_change_pointer_value;

function shen_get(V4497) {
  if (V4497 == undefined) return shen_get;
  return (function lambda1590(V4498) {return (V4498 == undefined) ? lambda1590 : new Shen_tco_obj(function() {return (function lambda1589(V4499) {return (V4499 == undefined) ? lambda1589 : new Shen_tco_obj(function() {return ((function(N) {return new Shen_tco_obj(function() {return ((function(Entry) {return new Shen_tco_obj(function() {return ((function(Result) {return new Shen_tco_obj(function() {return (((shen_empty$question$_js(Result))) ? (shen_tail_call(shen_interror, "value not found~%")([])) : Result[2]);});})(shen_tail_call(shen_tail_call(shen_assoc, [shen_type_cons, V4497, [shen_type_cons, V4498, []]]), Entry)))
;});})(trap_error_js(function() {return shen_tail_call(shen_tail_call(shen_$lt$_vector, V4499), N);}, function(E) {return shen_tail_call(shen_tail_call(shen_interror, "pointer not found~%"), []);})))
;});})(shen_tail_call(shen_tail_call(shen_hash, V4497), shen_tail_call(shen_limit, V4499))))
;});});});});
}
shen_get;

function shen_hash(V4500) {
  if (V4500 == undefined) return shen_hash;
  return (function lambda1591(V4501) {return (V4501 == undefined) ? lambda1591 : new Shen_tco_obj(function() {return ((function(Hash) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, Hash);})) ? 1 : Hash);});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_mod), shen_tail_call(shen_sum, shen_tail_call(shen_tail_call(shen_map, shen_unit_string_$gt$byte), shen_tail_call(shen_explode, V4500)))), V4501)))
;});});
}
shen_hash;

function shen_unit_string_$gt$byte(V4506) {
  if (V4506 == undefined) return shen_unit_string_$gt$byte;
  return ((shen_tail_call(function() {return shen_equal$question$_js("e", V4506);})) ? 101 : ((shen_tail_call(function() {return shen_equal$question$_js("E", V4506);})) ? 69 : ((shen_tail_call(function() {return shen_equal$question$_js("t", V4506);})) ? 116 : ((shen_tail_call(function() {return shen_equal$question$_js("T", V4506);})) ? 84 : ((shen_tail_call(function() {return shen_equal$question$_js("a", V4506);})) ? 97 : ((shen_tail_call(function() {return shen_equal$question$_js("A", V4506);})) ? 65 : ((shen_tail_call(function() {return shen_equal$question$_js("o", V4506);})) ? 111 : ((shen_tail_call(function() {return shen_equal$question$_js("O", V4506);})) ? 79 : ((shen_tail_call(function() {return shen_equal$question$_js("n", V4506);})) ? 110 : ((shen_tail_call(function() {return shen_equal$question$_js("N", V4506);})) ? 78 : ((shen_tail_call(function() {return shen_equal$question$_js("i", V4506);})) ? 105 : ((shen_tail_call(function() {return shen_equal$question$_js("I", V4506);})) ? 73 : ((shen_tail_call(function() {return shen_equal$question$_js("r", V4506);})) ? 114 : ((shen_tail_call(function() {return shen_equal$question$_js("R", V4506);})) ? 82 : ((shen_tail_call(function() {return shen_equal$question$_js("s", V4506);})) ? 115 : ((shen_tail_call(function() {return shen_equal$question$_js("S", V4506);})) ? 83 : ((shen_tail_call(function() {return shen_equal$question$_js("h", V4506);})) ? 104 : ((shen_tail_call(function() {return shen_equal$question$_js("H", V4506);})) ? 72 : ((shen_tail_call(function() {return shen_equal$question$_js("d", V4506);})) ? 100 : ((shen_tail_call(function() {return shen_equal$question$_js("D", V4506);})) ? 68 : ((shen_tail_call(function() {return shen_equal$question$_js("+", V4506);})) ? 43 : ((shen_tail_call(function() {return shen_equal$question$_js("-", V4506);})) ? 45 : ((shen_tail_call(function() {return shen_equal$question$_js("0", V4506);})) ? 48 : ((shen_tail_call(function() {return shen_equal$question$_js("1", V4506);})) ? 49 : ((shen_tail_call(function() {return shen_equal$question$_js("2", V4506);})) ? 50 : ((shen_tail_call(function() {return shen_equal$question$_js("3", V4506);})) ? 51 : ((shen_tail_call(function() {return shen_equal$question$_js("4", V4506);})) ? 52 : ((shen_tail_call(function() {return shen_equal$question$_js("5", V4506);})) ? 53 : ((shen_tail_call(function() {return shen_equal$question$_js("6", V4506);})) ? 54 : ((shen_tail_call(function() {return shen_equal$question$_js("7", V4506);})) ? 55 : ((shen_tail_call(function() {return shen_equal$question$_js("8", V4506);})) ? 56 : ((shen_tail_call(function() {return shen_equal$question$_js("9", V4506);})) ? 57 : ((shen_tail_call(function() {return shen_equal$question$_js("l", V4506);})) ? 108 : ((shen_tail_call(function() {return shen_equal$question$_js("L", V4506);})) ? 76 : ((shen_tail_call(function() {return shen_equal$question$_js("f", V4506);})) ? 102 : ((shen_tail_call(function() {return shen_equal$question$_js("F", V4506);})) ? 70 : ((shen_tail_call(function() {return shen_equal$question$_js("m", V4506);})) ? 109 : ((shen_tail_call(function() {return shen_equal$question$_js("M", V4506);})) ? 77 : ((shen_tail_call(function() {return shen_equal$question$_js("c", V4506);})) ? 99 : ((shen_tail_call(function() {return shen_equal$question$_js("C", V4506);})) ? 67 : ((shen_tail_call(function() {return shen_equal$question$_js("(", V4506);})) ? 40 : ((shen_tail_call(function() {return shen_equal$question$_js(")", V4506);})) ? 41 : ((shen_tail_call(function() {return shen_equal$question$_js("u", V4506);})) ? 117 : ((shen_tail_call(function() {return shen_equal$question$_js("U", V4506);})) ? 85 : ((shen_tail_call(function() {return shen_equal$question$_js("g", V4506);})) ? 103 : ((shen_tail_call(function() {return shen_equal$question$_js("G", V4506);})) ? 71 : ((shen_tail_call(function() {return shen_equal$question$_js("y", V4506);})) ? 121 : ((shen_tail_call(function() {return shen_equal$question$_js("Y", V4506);})) ? 89 : ((shen_tail_call(function() {return shen_equal$question$_js("p", V4506);})) ? 112 : ((shen_tail_call(function() {return shen_equal$question$_js("P", V4506);})) ? 80 : ((shen_tail_call(function() {return shen_equal$question$_js("w", V4506);})) ? 119 : ((shen_tail_call(function() {return shen_equal$question$_js("W", V4506);})) ? 87 : ((shen_tail_call(function() {return shen_equal$question$_js("b", V4506);})) ? 98 : ((shen_tail_call(function() {return shen_equal$question$_js("B", V4506);})) ? 66 : ((shen_tail_call(function() {return shen_equal$question$_js("v", V4506);})) ? 118 : ((shen_tail_call(function() {return shen_equal$question$_js("V", V4506);})) ? 86 : ((shen_tail_call(function() {return shen_equal$question$_js("k", V4506);})) ? 107 : ((shen_tail_call(function() {return shen_equal$question$_js("K", V4506);})) ? 75 : ((shen_tail_call(function() {return shen_equal$question$_js("x", V4506);})) ? 120 : ((shen_tail_call(function() {return shen_equal$question$_js("X", V4506);})) ? 88 : ((shen_tail_call(function() {return shen_equal$question$_js("j", V4506);})) ? 106 : ((shen_tail_call(function() {return shen_equal$question$_js("J", V4506);})) ? 74 : ((shen_tail_call(function() {return shen_equal$question$_js("q", V4506);})) ? 113 : ((shen_tail_call(function() {return shen_equal$question$_js("Q", V4506);})) ? 81 : ((shen_tail_call(function() {return shen_equal$question$_js("z", V4506);})) ? 122 : ((shen_tail_call(function() {return shen_equal$question$_js("Z", V4506);})) ? 90 : ((shen_tail_call(function() {return shen_equal$question$_js("[", V4506);})) ? 91 : ((shen_tail_call(function() {return shen_equal$question$_js("]", V4506);})) ? 93 : ((shen_tail_call(function() {return shen_equal$question$_js("{", V4506);})) ? 123 : ((shen_tail_call(function() {return shen_equal$question$_js("}", V4506);})) ? 125 : ((shen_tail_call(function() {return shen_equal$question$_js("=", V4506);})) ? 61 : ((shen_tail_call(function() {return shen_equal$question$_js("_", V4506);})) ? 95 : ((shen_tail_call(function() {return shen_equal$question$_js("!", V4506);})) ? 33 : ((shen_tail_call(function() {return shen_equal$question$_js("?", V4506);})) ? 63 : ((shen_tail_call(function() {return shen_equal$question$_js("#", V4506);})) ? 35 : ((shen_tail_call(function() {return shen_equal$question$_js("\"", V4506);})) ? 34 : ((shen_tail_call(function() {return shen_equal$question$_js("\x0d", V4506);})) ? 13 : ((shen_tail_call(function() {return shen_equal$question$_js("\x0a", V4506);})) ? 10 : ((shen_tail_call(function() {return shen_equal$question$_js("	", V4506);})) ? 9 : ((shen_tail_call(function() {return shen_equal$question$_js("$", V4506);})) ? 36 : ((shen_tail_call(function() {return shen_equal$question$_js("&", V4506);})) ? 38 : ((shen_tail_call(function() {return shen_equal$question$_js("*", V4506);})) ? 42 : ((shen_tail_call(function() {return shen_equal$question$_js("/", V4506);})) ? 47 : ((shen_tail_call(function() {return shen_equal$question$_js(",", V4506);})) ? 44 : ((shen_tail_call(function() {return shen_equal$question$_js(".", V4506);})) ? 46 : ((shen_tail_call(function() {return shen_equal$question$_js(":", V4506);})) ? 58 : ((shen_tail_call(function() {return shen_equal$question$_js(";", V4506);})) ? 59 : ((shen_tail_call(function() {return shen_equal$question$_js("<", V4506);})) ? 60 : ((shen_tail_call(function() {return shen_equal$question$_js(">", V4506);})) ? 62 : ((shen_tail_call(function() {return shen_equal$question$_js("@", V4506);})) ? 64 : ((shen_tail_call(function() {return shen_equal$question$_js("%", V4506);})) ? 37 : ((shen_tail_call(function() {return shen_equal$question$_js("'", V4506);})) ? 39 : ((shen_tail_call(function() {return shen_equal$question$_js("`", V4506);})) ? 96 : ((shen_tail_call(function() {return shen_equal$question$_js("|", V4506);})) ? 124 : ((shen_tail_call(function() {return shen_equal$question$_js("~", V4506);})) ? 126 : ((shen_tail_call(function() {return shen_equal$question$_js("\\", V4506);})) ? 92 : ((shen_tail_call(function() {return shen_equal$question$_js(" ", V4506);})) ? 32 : (shen_tail_call(shen_interror, "Cannot map unit string to byte~%")([])))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))))));
}
shen_unit_string_$gt$byte;

function shen_mod(V4507) {
  if (V4507 == undefined) return shen_mod;
  return (function lambda1592(V4508) {return (V4508 == undefined) ? lambda1592 : new Shen_tco_obj(function() {return (shen_tail_call(shen_get_fn_js(shen_modh), V4507)(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_multiples), V4507), [shen_type_cons, V4508, []])));});});
}
shen_mod;

function shen_multiples(V4509) {
  if (V4509 == undefined) return shen_multiples;
  return (function lambda1593(V4510) {return (V4510 == undefined) ? lambda1593 : new Shen_tco_obj(function() {return (((shen_is_type_js(V4510, shen_type_cons) && (V4510[1] > V4509))) ? V4510[2] : ((shen_is_type_js(V4510, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_multiples), V4509)([shen_type_cons, (2 * V4510[1]), V4510])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_multiples"]))));});});
}
shen_multiples;

function shen_modh(V4513) {
  if (V4513 == undefined) return shen_modh;
  return (function lambda1594(V4514) {return (V4514 == undefined) ? lambda1594 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V4513);})) ? 0 : (((shen_empty$question$_js(V4514))) ? V4513 : (((shen_is_type_js(V4514, shen_type_cons) && (V4514[1] > V4513))) ? (((shen_empty$question$_js(V4514[2]))) ? V4513 : (shen_tail_call(shen_get_fn_js(shen_modh), V4513)(V4514[2]))) : ((shen_is_type_js(V4514, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_modh), (V4513 - V4514[1]))(V4514)) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_modh"]))))));});});
}
shen_modh;

function shen_sum(V4515) {
  if (V4515 == undefined) return shen_sum;
  return (((shen_empty$question$_js(V4515))) ? 0 : ((shen_is_type_js(V4515, shen_type_cons)) ? (V4515[1] + shen_tail_call(shen_sum, V4515[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "sum"]))));
}
shen_sum;

function shen_head(V4522) {
  if (V4522 == undefined) return shen_head;
  return ((shen_is_type_js(V4522, shen_type_cons)) ? V4522[1] : (shen_tail_call(shen_interror, "head expects a non-empty list")([])));
}
shen_head;

function shen_tail(V4529) {
  if (V4529 == undefined) return shen_tail;
  return ((shen_is_type_js(V4529, shen_type_cons)) ? V4529[2] : (shen_tail_call(shen_interror, "tail expects a non-empty list")([])));
}
shen_tail;

function shen_hdstr(V4530) {
  if (V4530 == undefined) return shen_hdstr;
  return V4530[0];
}
shen_hdstr;

function shen_intersection(V4533) {
  if (V4533 == undefined) return shen_intersection;
  return (function lambda1595(V4534) {return (V4534 == undefined) ? lambda1595 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4533))) ? [] : ((shen_is_type_js(V4533, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_element$question$, V4533[1]), V4534)) ? [shen_type_cons, V4533[1], shen_tail_call(shen_tail_call(shen_intersection, V4533[2]), V4534)] : (shen_tail_call(shen_intersection, V4533[2])(V4534))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "intersection"]))));});});
}
shen_intersection;

function shen_reverse(V4535) {
  if (V4535 == undefined) return shen_reverse;
  return (shen_tail_call(shen_get_fn_js(shen_reverse$_help), V4535)([]));
}
shen_reverse;

function shen_reverse$_help(V4536) {
  if (V4536 == undefined) return shen_reverse$_help;
  return (function lambda1596(V4537) {return (V4537 == undefined) ? lambda1596 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4536))) ? V4537 : ((shen_is_type_js(V4536, shen_type_cons)) ? (shen_tail_call(shen_get_fn_js(shen_reverse$_help), V4536[2])([shen_type_cons, V4536[1], V4537])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "shen_reverse$_help"]))));});});
}
shen_reverse$_help;

function shen_union(V4538) {
  if (V4538 == undefined) return shen_union;
  return (function lambda1597(V4539) {return (V4539 == undefined) ? lambda1597 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4538))) ? V4539 : ((shen_is_type_js(V4538, shen_type_cons)) ? ((shen_tail_call(shen_tail_call(shen_element$question$, V4538[1]), V4539)) ? (shen_tail_call(shen_union, V4538[2])(V4539)) : [shen_type_cons, V4538[1], shen_tail_call(shen_tail_call(shen_union, V4538[2]), V4539)]) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "union"]))));});});
}
shen_union;

function shen_y_or_n$question$(V4540) {
  if (V4540 == undefined) return shen_y_or_n$question$;
  return ((function(Message) {return new Shen_tco_obj(function() {return ((function(Input) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js("y", Input);})) ? true : ((shen_tail_call(function() {return shen_equal$question$_js("n", Input);})) ? false : (shen_tail_call(shen_tail_call(shen_intoutput, "please answer y or n~%"), []),
  (shen_y_or_n$question$(V4540)))));});})(shen_tail_call(shen_tail_call(shen_intmake_string, "~A"), [shen_tuple, shen_tail_call(shen_input), []])))
;});})(shen_tail_call(shen_tail_call(shen_intoutput, "~A (y/n) "), [shen_tuple, V4540, []])))
;
}
shen_y_or_n$question$;


function shen_subst(V4550) {
  if (V4550 == undefined) return shen_subst;
  return (function lambda1599(V4551) {return (V4551 == undefined) ? lambda1599 : new Shen_tco_obj(function() {return (function lambda1598(V4552) {return (V4552 == undefined) ? lambda1598 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4552, V4551);})) ? V4550 : ((shen_is_type_js(V4552, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V4550), V4551), V4552[1]), shen_tail_call(shen_tail_call(shen_tail_call(shen_subst, V4550), V4551), V4552[2])] : V4552));});});});});
}
shen_subst;

function shen_cd(V4554) {
  if (V4554 == undefined) return shen_cd;
  return (shen_globals[[shen_type_symbol, "$asterisk$home_directory$asterisk$"][1]] = ((shen_tail_call(function() {return shen_equal$question$_js(V4554, "");})) ? "" : shen_tail_call(shen_tail_call(shen_intmake_string, "~A/"), [shen_tuple, V4554, []])));
}
shen_cd;

function shen_map(V4557) {
  if (V4557 == undefined) return shen_map;
  return (function lambda1600(V4558) {return (V4558 == undefined) ? lambda1600 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4558))) ? [] : ((shen_is_type_js(V4558, shen_type_cons)) ? [shen_type_cons, shen_tail_call(shen_get_fn_js(V4557), V4558[1]), shen_tail_call(shen_tail_call(shen_map, V4557), V4558[2])] : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "map"]))));});});
}
shen_map;

function shen_length(V4559) {
  if (V4559 == undefined) return shen_length;
  return (shen_tail_call(shen_get_fn_js(shen_length_h), V4559)(0));
}
shen_length;

function shen_length_h(V4560) {
  if (V4560 == undefined) return shen_length_h;
  return (function lambda1601(V4561) {return (V4561 == undefined) ? lambda1601 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4560))) ? V4561 : (shen_tail_call(shen_get_fn_js(shen_length_h), V4560[2])((V4561 + 1))));});});
}
shen_length_h;

function shen_occurrences(V4570) {
  if (V4570 == undefined) return shen_occurrences;
  return (function lambda1602(V4571) {return (V4571 == undefined) ? lambda1602 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4571, V4570);})) ? 1 : ((shen_is_type_js(V4571, shen_type_cons)) ? (shen_tail_call(shen_tail_call(shen_occurrences, V4570), V4571[1]) + shen_tail_call(shen_tail_call(shen_occurrences, V4570), V4571[2])) : 0));});});
}
shen_occurrences;

function shen_nth(V4579) {
  if (V4579 == undefined) return shen_nth;
  return (function lambda1603(V4580) {return (V4580 == undefined) ? lambda1603 : new Shen_tco_obj(function() {return (((shen_tail_call(function() {return shen_equal$question$_js(1, V4579);}) && shen_is_type_js(V4580, shen_type_cons))) ? V4580[1] : ((shen_is_type_js(V4580, shen_type_cons)) ? (shen_tail_call(shen_nth, (V4579 - 1))(V4580[2])) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "nth"]))));});});
}
shen_nth;

function shen_integer$question$(V4581) {
  if (V4581 == undefined) return shen_integer$question$;
  return ((typeof(V4581) == 'number') && shen_tail_call((function(Abs) {return new Shen_tco_obj(function() {return shen_tail_call(shen_tail_call(shen_get_fn_js(shen_integer_test$question$), Abs), shen_tail_call(shen_tail_call(shen_get_fn_js(shen_magless), Abs), 1));});}), shen_tail_call(shen_get_fn_js(shen_abs), V4581))
);
}
shen_integer$question$;

function shen_abs(V4582) {
  if (V4582 == undefined) return shen_abs;
  return (((V4582 > 0)) ? V4582 : (0 - V4582));
}
shen_abs;

function shen_magless(V4583) {
  if (V4583 == undefined) return shen_magless;
  return (function lambda1604(V4584) {return (V4584 == undefined) ? lambda1604 : new Shen_tco_obj(function() {return ((function(Nx10) {return new Shen_tco_obj(function() {return (((Nx10 > V4583)) ? V4584 : (shen_tail_call(shen_get_fn_js(shen_magless), V4583)(Nx10)));});})((V4584 * 10)))
;});});
}
shen_magless;

function shen_integer_test$question$(V4588) {
  if (V4588 == undefined) return shen_integer_test$question$;
  return (function lambda1605(V4589) {return (V4589 == undefined) ? lambda1605 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(0, V4588);})) ? true : ((((V4588 > 0) && (V4588 < 1))) ? false : ((function(Abs_N) {return new Shen_tco_obj(function() {return (((0 > Abs_N)) ? (shen_integer$question$(V4588)) : (shen_tail_call(shen_get_fn_js(shen_integer_test$question$), Abs_N)(V4589)));});})((V4588 - V4589)))
));});});
}
shen_integer_test$question$;

function shen_mapcan(V4592) {
  if (V4592 == undefined) return shen_mapcan;
  return (function lambda1606(V4593) {return (V4593 == undefined) ? lambda1606 : new Shen_tco_obj(function() {return (((shen_empty$question$_js(V4593))) ? [] : ((shen_is_type_js(V4593, shen_type_cons)) ? (shen_tail_call(shen_append, shen_tail_call(shen_get_fn_js(V4592), V4593[1]))(shen_tail_call(shen_tail_call(shen_mapcan, V4592), V4593[2]))) : (shen_get_fn_js(shen_sys_error)([shen_type_symbol, "mapcan"]))));});});
}
shen_mapcan;

function shen_read_file_as_bytelist(V4594) {
  if (V4594 == undefined) return shen_read_file_as_bytelist;
  return ((function(Stream) {return new Shen_tco_obj(function() {return ((function(Byte) {return new Shen_tco_obj(function() {return ((function(Bytes) {return new Shen_tco_obj(function() {return ((function(Close) {return new Shen_tco_obj(function() {return (shen_reverse(Bytes));});})(shen_tail_call(shen_close, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_read_file_as_bytelist_help), Stream), Byte), [])))
;});})(shen_tail_call(shen_read_byte, Stream)))
;});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), V4594), [shen_type_symbol, "shen_in"])))
;
}
shen_read_file_as_bytelist;

function shen_read_file_as_bytelist_help(V4595) {
  if (V4595 == undefined) return shen_read_file_as_bytelist_help;
  return (function lambda1608(V4596) {return (V4596 == undefined) ? lambda1608 : new Shen_tco_obj(function() {return (function lambda1607(V4597) {return (V4597 == undefined) ? lambda1607 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(-1, V4596);})) ? V4597 : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_read_file_as_bytelist_help), V4595), shen_tail_call(shen_read_byte, V4595))([shen_type_cons, V4596, V4597])));});});});});
}
shen_read_file_as_bytelist_help;

function shen_read_file_as_string(V4598) {
  if (V4598 == undefined) return shen_read_file_as_string;
  return ((function(Stream) {return new Shen_tco_obj(function() {return (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rfas_h), Stream), shen_tail_call(shen_read_byte, Stream))(""));});})(shen_tail_call(shen_tail_call(shen_tail_call(shen_open, [shen_type_symbol, "file"]), V4598), [shen_type_symbol, "shen_in"])))
;
}
shen_read_file_as_string;

function shen_rfas_h(V4599) {
  if (V4599 == undefined) return shen_rfas_h;
  return (function lambda1610(V4600) {return (V4600 == undefined) ? lambda1610 : new Shen_tco_obj(function() {return (function lambda1609(V4601) {return (V4601 == undefined) ? lambda1609 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(-1, V4600);})) ? (shen_tail_call(shen_close, V4599),
  V4601) : (shen_tail_call(shen_tail_call(shen_get_fn_js(shen_rfas_h), V4599), shen_tail_call(shen_read_byte, V4599))((V4601 + shen_tail_call(shen_n_$gt$string, V4600)))));});});});});
}
shen_rfas_h;

function shen_$eq$$eq$(V4610) {
  if (V4610 == undefined) return shen_$eq$$eq$;
  return (function lambda1611(V4611) {return (V4611 == undefined) ? lambda1611 : new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(V4611, V4610);})) ? true : false);});});
}
shen_$eq$$eq$;

function shen_abort() {return (shen_simple_error(""));}
shen_abort;

function shen_read() {return shen_tail_call(shen_lineread)[1];}
shen_read;

function shen_input() {return (shen_eval(shen_tail_call(shen_read)));}
shen_input;

function shen_input$plus$(V4617) {
  if (V4617 == undefined) return shen_input$plus$;
  return (function lambda1612(V4618) {return (V4618 == undefined) ? lambda1612 : new Shen_tco_obj(function() {return ((function(Input) {return new Shen_tco_obj(function() {return ((function(Check) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(false, Check);})) ? (shen_tail_call(shen_tail_call(shen_intoutput, "input is not of type ~S: please re-enter "), [shen_tuple, V4618, []]),
  (shen_tail_call(shen_input$plus$, [shen_type_symbol, "$colon$"])(V4618))) : (shen_eval(Input)));});})(shen_tail_call(shen_tail_call(shen_get_fn_js(shen_typecheck), Input), V4618)))
;});})(shen_tail_call(shen_read)))
;});});
}
shen_input$plus$;

function shen_bound$question$(V4619) {
  if (V4619 == undefined) return shen_bound$question$;
  return (shen_is_type_js(V4619, shen_type_symbol) && shen_tail_call((function(Val) {return new Shen_tco_obj(function() {return ((shen_tail_call(function() {return shen_equal$question$_js(Val, [shen_type_symbol, "shen_this_symbol_is_unbound"]);})) ? false : true);});}), trap_error_js(function() {return shen_tail_call(shen_value, V4619);}, function(E) {return [shen_type_symbol, "shen_this_symbol_is_unbound"];}))
);
}
shen_bound$question$;

function shen_string_$gt$bytes(V4620) {
  if (V4620 == undefined) return shen_string_$gt$bytes;
  return ((shen_tail_call(function() {return shen_equal$question$_js("", V4620);})) ? [] : [shen_type_cons, shen_tail_call(shen_get_fn_js(shen_unit_string_$gt$byte), V4620[0]), shen_tail_call(shen_get_fn_js(shen_string_$gt$bytes), shen_tail_call(shen_tlstr, V4620))]);
}
shen_string_$gt$bytes;

function shen_maxinferences(V4621) {
  if (V4621 == undefined) return shen_maxinferences;
  return (shen_globals[[shen_type_symbol, "shen_$asterisk$maxinferences$asterisk$"][1]] = V4621);
}
shen_maxinferences;

function shen_inferences(V4626) {
  if (V4626 == undefined) return shen_inferences;
  return (shen_value([shen_type_symbol, "shen_$asterisk$infs$asterisk$"]));
}
shen_inferences;

function shen_hush(V4631) {
  if (V4631 == undefined) return shen_hush;
  return ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "$plus$"], V4631);})) ? (shen_globals[[shen_type_symbol, "shen_$asterisk$hush$asterisk$"][1]] = true) : ((shen_tail_call(function() {return shen_equal$question$_js([shen_type_symbol, "_"], V4631);})) ? ((shen_globals[[shen_type_symbol, "shen_$asterisk$hush$asterisk$"][1]] = false),
  [shen_type_symbol, "shen_unhushed"]) : (shen_tail_call(shen_interror, "'hush' expects a + or a -~%")([]))));
}
shen_hush;

