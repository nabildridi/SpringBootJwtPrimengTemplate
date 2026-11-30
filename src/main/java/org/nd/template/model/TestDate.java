package org.nd.template.model;

import java.time.LocalDate;

import org.nd.template.utils.JsonNodeToLocalDate;
import org.nd.template.utils.LocalDateToJsonNode;

import tools.jackson.databind.annotation.JsonDeserialize;
import tools.jackson.databind.annotation.JsonSerialize;

public class TestDate {

	@JsonSerialize(converter = LocalDateToJsonNode.class)
	@JsonDeserialize(converter = JsonNodeToLocalDate.class)
	private LocalDate makeDate;

	public LocalDate getMakeDate() {
		return makeDate;
	}

	public void setMakeDate(LocalDate makeDate) {
		this.makeDate = makeDate;
	}

}
